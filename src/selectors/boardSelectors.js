import { createSelector } from '@reduxjs/toolkit';
import { selectAllBoards, selectBoardById } from '../features/boards/boardsSlice';
import { selectColumnById, selectColumnEntities } from '../features/columns/columnsSlice';
import { selectCardEntities } from '../features/cards/cardsSlice';

export const selectBoardSummaries = createSelector(
  [selectAllBoards, selectColumnEntities],
  (boards, columnEntities) =>
    boards.map((board) => ({
      id: board.id,
      title: board.title,
      columnCount: board.columnIds.length,
      cardCount: board.columnIds.reduce(
        (total, columnId) => total + (columnEntities[columnId]?.cardIds.length ?? 0),
        0
      ),
    }))
);

export const selectColumnsForBoard = createSelector(
  [selectBoardById, selectColumnEntities],
  (board, columnEntities) => (board ? board.columnIds.map((id) => columnEntities[id]) : [])
);

export function cardMatchesFilter(card, text, label) {
  if (label && label !== 'all' && card.label !== label) return false;
  if (!text) return true;

  const query = text.toLowerCase();
  return (
    card.title.toLowerCase().includes(query) ||
    card.description.toLowerCase().includes(query)
  );
}

export const selectVisibleCards = createSelector(
  [
    selectColumnById,
    selectCardEntities,
    (state, columnId, text) => text,
    (state, columnId, text, label) => label,
  ],
  (column, cardEntities, text, label) =>
    column
      ? column.cardIds
          .map((id) => cardEntities[id])
          .filter((card) => cardMatchesFilter(card, text, label))
      : []
);

export const selectBoardCardStats = createSelector(
  [
    selectColumnsForBoard,
    selectCardEntities,
    (state, boardId, text) => text,
    (state, boardId, text, label) => label,
  ],
  (columns, cardEntities, text, label) => {
    const cards = columns.flatMap((column) => column.cardIds.map((id) => cardEntities[id]));
    return {
      total: cards.length,
      matching: cards.filter((card) => cardMatchesFilter(card, text, label)).length,
    };
  }
);
