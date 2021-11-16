import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import {
  boardDeleted,
  columnDeleted,
  cardAdded,
  cardDeleted,
} from '../../app/sharedActions';

const cardsAdapter = createEntityAdapter();

const cardsSlice = createSlice({
  name: 'cards',
  initialState: cardsAdapter.getInitialState(),
  reducers: {
    cardUpdated: cardsAdapter.updateOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(cardAdded, (state, action) => {
        cardsAdapter.addOne(state, action.payload);
      })
      .addCase(cardDeleted, (state, action) => {
        cardsAdapter.removeOne(state, action.payload.cardId);
      })
      .addCase(columnDeleted, (state, action) => {
        cardsAdapter.removeMany(state, action.payload.cardIds);
      })
      .addCase(boardDeleted, (state, action) => {
        cardsAdapter.removeMany(state, action.payload.cardIds);
      });
  },
});

export const { cardUpdated } = cardsSlice.actions;
export { cardAdded, cardDeleted };

export const {
  selectById: selectCardById,
  selectEntities: selectCardEntities,
} = cardsAdapter.getSelectors((state) => state.cards);

export default cardsSlice.reducer;
