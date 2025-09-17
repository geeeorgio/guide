import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';

import { factsReducer } from './slices/facts/slice';
import { mapReducer } from './slices/map/slice';
import { onboardingReducer } from './slices/onboarding/slice';
import { placesReducer } from './slices/places/slice';

const persistPlacesConfig = {
  key: 'places',
  storage: AsyncStorage,
};

const persistedPlacesReducer = persistReducer(
  persistPlacesConfig,
  placesReducer,
);

const persistOnboardingConfig = {
  key: 'onboarding',
  storage: AsyncStorage,
};

const persistedOnboardingReducer = persistReducer(
  persistOnboardingConfig,
  onboardingReducer,
);

const store = configureStore({
  reducer: {
    places: persistedPlacesReducer,
    facts: factsReducer,
    map: mapReducer,
    onboarding: persistedOnboardingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

const persistor = persistStore(store);

export { persistor, store };

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
