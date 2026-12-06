import { test, expect } from "@playwright/test";

const routes = [
  "/",
  "/auth",
  "/settings",
  "/about",
  "/eat",
  "/drawings",
  "/experiments/fileUpload",
  "/experiments/formValidation",
  "/experiments/moveLists",
  "/experiments/stopWatch",
  "/experiments/imageCarousels",
  "/experiments/ticTacToe",
  "/experiments/localLlm",
  "/gifts",
];

function isIgnoredNoiseError(text: string): boolean {
  const lowerText = text.toLowerCase();
  return (
    text.includes("Failed to load resource") ||
    text.includes("the server responded with a status of 403") ||
    text.includes("window[S2][Cc()] is undefined") ||
    (text.includes("window[") && text.includes("] is undefined")) ||
    (text.includes("can't access property") &&
      text.includes("is undefined")) ||
    lowerText.includes("missing required parameters: sitekey") ||
    (lowerText.includes("content security policy") &&
      lowerText.includes("report-only")) ||
    text.includes("requestStorageAccess: Permission denied")
  );
}

test.describe("Smoke Tests - Navigation and Errors", () => {
  routes.forEach((route) => {
    test(`should navigate to ${route} without console errors`, async ({
      page,
    }) => {
      const errors: string[] = [];

      // Listen for console errors
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          const text = msg.text();
          if (isIgnoredNoiseError(text)) return;
          errors.push(text);
        }
      });

      // Listen for uncaught exceptions
      page.on("pageerror", (exception) => {
        if (isIgnoredNoiseError(exception.message)) return;
        errors.push(exception.message);
      });

      await page.goto(route);

      // Wait for the navigation logo to be visible, ensuring the page has rendered
      await expect(page.getByLabel("Go to home")).toBeVisible();

      // Assert that no errors were caught
      expect(
        errors,
        `Found console errors during navigation:\n${errors.join("\n")}`,
      ).toEqual([]);
    });
  });
});
