import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

interface FactsState {
  facts: string[];
}

const initialState: FactsState = {
  facts: [
    "France is one of the world's largest wine producers, producing billions of liters each year.",
    'Winemaking in France dates back to Roman times, around the 6th century BC.',
    'Each wine-growing region in France has its own rules for wine production and labeling.',
    "The AOC (Appellation d'Origine Contrôlée) system defines the quality and origin standards of wine.",
    'The Bordeaux region is famous for its red wines based on Cabernet Sauvignon and Merlot.',
    'Burgundy is known for its Pinot Noir and Chardonnay, which are considered the benchmarks in the world.',
    'Champagne is the only region where a drink can officially be produced under the name "Champagne".',
    'In France, wines are often classified not by grape variety, but by region of production.',
    'The average French person consumes about 50 liters of wine per year.',
    'French wine cellars sometimes extend several kilometers underground.',
    'Wines from the Sauternes region are known for their sweet taste, which is due to the “noble rot” of the grapes.',
    'In the Middle Ages, wine was safer to drink than water due to the lack of clean sources.',
    'French winemakers store bottles in cellars for decades to age.',
    'The world’s most expensive wines, such as Romanée-Conti, are produced in France.',
    'Vineyards in Burgundy can be very small, sometimes less than a hectare.',
    'France has introduced a “terroir” system that takes into account soil, climate, and tradition.',
    'Provençal wines are known for their rosy hues and fresh aromas.',
    'There are over 200 grape varieties used for commercial wine production in France.',
    'Champagne production involves a second fermentation directly in the bottle.',
    'Some French vineyards have been family-owned for over 400 years.',
    'Bordeaux hosts a huge wine festival every year that attracts tourists from all over the world.',
    'The oldest vineyard in France is located in Alsace and is over 400 years old.',
    'French wines are exported to over 200 countries around the world.',
    'The Bordeaux classification system has hardly changed since 1855.',
    'In Champagne, grapes are harvested exclusively by hand so as not to damage the berries.',
    'France produces not only still and sparkling wines, but also fortified and dessert wines.',
    'Some French wines are made from a blend of several grape varieties.',
    'The vineyards of the Loire Valley are known for their fresh white wines, such as Sauvignon Blanc.',
    'Wine is often drunk with lunch and dinner in France, even on weekdays.',
    'Some of France’s wine cellars are listed as UNESCO World Heritage Sites.',
    'The Alsace region produces mainly white wines from Riesling, Gewürztraminer and Pinot Gris.',
    'French wines are often served by the glass in restaurants, not just by the bottle.',
    'Wine bottles can have different shapes depending on the region (Bordeaux, Burgundy, Alsatian).',
    'Some French vineyards are located on very steep slopes, which makes harvesting difficult.',
    'There are entire wine tourism routes in France with tastings and guides.',
    'Red wines lose their color saturation with age, becoming more terracotta.',
    'The largest wine museum in France is located in Bordeaux - Cité du Vin.',
    'The French town of Béziers hosts an annual wine and harvest festival.',
    'Producers often save special harvests for their own collections and do not sell them.',
    'Wine tasting in France is a whole ritual that includes evaluating color, aroma, and taste.',
  ],
};

const slice = createSlice({
  name: 'facts',
  initialState,
  reducers: {
    addFact: (state, { payload }: PayloadAction<string>) => {
      state.facts.push(payload);
    },
    removeFact: (state, { payload }: PayloadAction<number>) => {
      state.facts.splice(payload, 1);
    },
  },
});

export const { addFact, removeFact } = slice.actions;
export const factsReducer = slice.reducer;
