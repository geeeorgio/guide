import type { RootState } from 'src/redux/store';

export const selectFacts = (state: RootState) => state.facts.facts;

export const selectFactsCount = (state: RootState) => state.facts.facts.length;
