import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import {
  boardAdded,
  boardDeleted,
  columnAdded,
  columnDeleted,
  cardAdded,
  cardDeleted,
  cardMoved,
} from '../../app/sharedActions';

const columnsAdapter = createEntityAdapter();

const columnsSlice = createSlice({
  name: 'columns',
  initialState: columnsAdapter.getInitialState(),
  reducers: {
    columnRenamed(state, action) {
      const { id, title } = action.payload;
      columnsAdapter.updateOne(state, { id, changes: { title } });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(boardAdded, (state, action) => {
        const { id: boardId, columns } = action.payload;
        columnsAdapter.addMany(
          state,
          columns.map((column) => ({ ...column, boardId, cardIds: [] }))
        );
      })
      .addCase(boardDeleted, (state, action) => {
        columnsAdapter.removeMany(state, action.payload.columnIds);
      })
      .addCase(columnAdded, (state, action) => {
        columnsAdapter.addOne(state, { ...action.payload, cardIds: [] });
      })
      .addCase(columnDeleted, (state, action) => {
        columnsAdapter.removeOne(state, action.payload.columnId);
      })
      .addCase(cardAdded, (state, action) => {
        const { id, columnId } = action.payload;
        state.entities[columnId].cardIds.push(id);
      })
      .addCase(cardDeleted, (state, action) => {
        const { cardId, columnId } = action.payload;
        const column = state.entities[columnId];
        column.cardIds = column.cardIds.filter((id) => id !== cardId);
      })
      .addCase(cardMoved, (state, action) => {
        const { cardId, sourceColumnId, destinationColumnId, sourceIndex, destinationIndex } =
          action.payload;
        state.entities[sourceColumnId].cardIds.splice(sourceIndex, 1);
        state.entities[destinationColumnId].cardIds.splice(destinationIndex, 0, cardId);
      });
  },
});

export const { columnRenamed } = columnsSlice.actions;
export { columnAdded };

export const deleteColumn = (columnId) => (dispatch, getState) => {
  const column = getState().columns.entities[columnId];
  if (!column) return;

  dispatch(columnDeleted({ boardId: column.boardId, columnId, cardIds: column.cardIds }));
};

export const {
  selectById: selectColumnById,
  selectEntities: selectColumnEntities,
} = columnsAdapter.getSelectors((state) => state.columns);

export default columnsSlice.reducer;
