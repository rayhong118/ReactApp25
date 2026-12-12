import { atom, useAtomValue, useSetAtom } from "jotai";
import type { IEatQuery, TEatSort } from "./Eat.types";
import { useFetchCurrentUserRestaurantRatings } from "./hooks/hooks";

/**
 * Atoms for search query that will be used to fetch data from Firestore
 */
export const eatFilterSearchQueryAtom = atom<IEatQuery>({
  cityAndState: [],
  id: "",
});
export const eatSortAtom = atom<TEatSort | undefined>(undefined);

export const useGetEatSort = () => useAtomValue(eatSortAtom);
export const useSetEatSort = () => useSetAtom(eatSortAtom);

export const useGetFilterSearchQuery = () =>
  useAtomValue(eatFilterSearchQueryAtom);
export const useSetFilterSearchQuery = () =>
  useSetAtom(eatFilterSearchQueryAtom);

/**
 * Filter based on location (city and state) tag values
 */
export const useUpdateFilterSearchQueryCityAndState = () => {
  const setQuery = useSetFilterSearchQuery();
  return (cityAndState: string[]) => {
    setQuery((currentQuery) => ({ ...currentQuery, cityAndState }));
  };
};

/**
 * Hook for current user's rating of a specific restaurant.
 * Backed by the shared React Query cache so EatCard, EatDetail, and EatNoteInput
 * all trigger/receive updates consistently.
 */
export const useGetCurrentUserRestaurantRating = (restaurantId: string) => {
  const { data } = useFetchCurrentUserRestaurantRatings();
  if (!restaurantId) return 0;
  return data?.[restaurantId] ?? 0;
};
