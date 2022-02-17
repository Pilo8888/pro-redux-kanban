import { createAction, nanoid } from '@reduxjs/toolkit';

export const DEFAULT_COLUMN_TITLES = ['To do', 'In progress', 'Done'];

export const boardAdded = createAction('boards/boardAdded', (title) => ({
  payload: {
    id: nanoid(),
    title,
    columns: DEFAULT_COLUMN_TITLES.map((columnTitle) => ({
      id: nanoid(),
      title: columnTitle,
    })),
  },
}));

export const boardDeleted = createAction('boards/boardDeleted');

export const columnAdded = createAction('columns/columnAdded', ({ boardId, title }) => ({
  payload: { id: nanoid(), boardId, title },
}));

export const columnDeleted = createAction('columns/columnDeleted');

export const cardAdded = createAction(
  'cards/cardAdded',
  ({ columnId, title, description = '', label = 'none' }) => ({
    payload: { id: nanoid(), columnId, title, description, label },
  })
);

export const cardDeleted = createAction('cards/cardDeleted');

export const cardMoved = createAction('cards/cardMoved');
