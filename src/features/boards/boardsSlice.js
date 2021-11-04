import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { boardAdded, boardDeleted, columnAdded, columnDeleted } from '../../app/sharedActions';

const boardsAdapter = createEntityAdapter();

const boardsSlice = createSlice({
  name: 'boards',
  initialState: boardsAdapter.getInitialState(),
  reducers: {
    boardRenamed(state, action) {
      const { id, title } = action.payload;
      boardsAdapter.updateOne(state, { id, changes: { title } });
    },
    columnsReordered(state, action) {
      const { boardId, sourceIndex, destinationIndex } = action.payload;
      const board = state.entities[boardId];
      const [movedId] = board.columnIds.splice(sourceIndex, 1);
      board.columnIds.splice(destinationIndex, 0, movedId);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(boardAdded, (state, action) => {
        const { id, title, columns } = action.payload;
        boardsAdapter.addOne(state, { id, title, columnIds: columns.map((c) => c.id) });
      })
      .addCase(boardDeleted, (state, action) => {
        boardsAdapter.removeOne(state, action.payload.boardId);
      })
      .addCase(columnAdded, (state, action) => {
        const { id, boardId } = action.payload;
        state.entities[boardId].columnIds.push(id);
      })
      .addCase(columnDeleted, (state, action) => {
        const { boardId, columnId } = action.payload;
        const board = state.entities[boardId];
        board.columnIds = board.columnIds.filter((id) => id !== columnId);
      });
  },
});

export const { boardRenamed, columnsReordered } = boardsSlice.actions;
export { boardAdded };

export const deleteBoard = (boardId) => (dispatch, getState) => {
  const state = getState();
  const board = state.boards.entities[boardId];
  if (!board) return;

  const columnIds = board.columnIds;
  const cardIds = columnIds.flatMap((columnId) => state.columns.entities[columnId]?.cardIds ?? []);

  dispatch(boardDeleted({ boardId, columnIds, cardIds }));
};

export const {
  selectAll: selectAllBoards,
  selectById: selectBoardById,
} = boardsAdapter.getSelectors((state) => state.boards);

export default boardsSlice.reducer;
