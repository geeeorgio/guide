import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { Place } from 'src/types';

import { initialPlacesState } from './types';

const slice = createSlice({
  name: 'places',
  initialState: initialPlacesState,
  reducers: {
    setSelectedPlace: (state, { payload }: PayloadAction<Place>) => {
      state.selectedPlace = payload;
    },
    resetSelectedPlace: (state) => {
      state.selectedPlace = undefined;
    },
    toggleFavourite: (state, { payload }: PayloadAction<string>) => {
      const existingPlace = state.favourite.find(
        (place) => place.id === payload,
      );

      if (existingPlace) {
        state.favourite = state.favourite.filter(
          (place) => place.id !== payload,
        );
      } else {
        const placeToAdd = state.places.find((place) => place.id === payload);
        if (placeToAdd) {
          state.favourite.push(placeToAdd);
        }
      }
    },
  },
});

export const { setSelectedPlace, resetSelectedPlace, toggleFavourite } =
  slice.actions;
export const placesReducer = slice.reducer;
