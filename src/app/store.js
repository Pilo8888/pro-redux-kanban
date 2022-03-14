import { configureStore } from '@reduxjs/toolkit';
import boardsReducer from '../features/boards/boardsSlice';
import columnsReducer from '../features/columns/columnsSlice';
import cardsReducer from '../features/cards/cardsSlice';
import { loadState, persistMiddleware } from '../middleware/persist';
import { seedDemoBoard } from './seed';

const savedState = loadState();

export const store = configureStore({
  reducer: {
    boards: boardsReducer,
    columns: columnsReducer,
    cards: cardsReducer,
  },
  preloadedState: savedState,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(persistMiddleware),
});

if (!savedState) {
  seedDemoBoard(store);
}
