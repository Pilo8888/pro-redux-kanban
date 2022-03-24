import { useCallback, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import { boardRenamed, columnsReordered, selectBoardById } from '../features/boards/boardsSlice';
import { columnAdded } from '../features/columns/columnsSlice';
import { cardMoved, selectCardById } from '../features/cards/cardsSlice';
import { selectBoardCardStats } from '../selectors/boardSelectors';
import Column from '../components/Column';
import CardModal from '../components/CardModal';
import FilterBar from '../components/FilterBar';
import EditableTitle from '../components/EditableTitle';

export default function BoardPage() {
  const { boardId } = useParams();
  const dispatch = useDispatch();
  const board = useSelector((state) => selectBoardById(state, boardId));

  const [searchParams, setSearchParams] = useSearchParams();
  const filterText = searchParams.get('q') ?? '';
  const filterLabel = searchParams.get('label') ?? 'all';
  const stats = useSelector((state) =>
    selectBoardCardStats(state, boardId, filterText, filterLabel)
  );

  const [openCardId, setOpenCardId] = useState(null);
  const openCard = useSelector((state) =>
    openCardId ? selectCardById(state, openCardId) : undefined
  );
  const closeModal = useCallback(() => setOpenCardId(null), []);

  const [newColumnTitle, setNewColumnTitle] = useState('');

  if (!board) {
    return (
      <div className="page not-found">
        <h1 className="page-title">Board not found</h1>
        <p>This board does not exist. It may have been deleted.</p>
        <Link to="/" className="button button-primary">
          Back to boards
        </Link>
      </div>
    );
  }

  function handleFilterChange({ text, label }) {
    const params = {};
    if (text) params.q = text;
    if (label !== 'all') params.label = label;
    setSearchParams(params, { replace: true });
  }

  function handleAddColumn(event) {
    event.preventDefault();
    const title = newColumnTitle.trim();
    if (!title) return;

    dispatch(columnAdded({ boardId, title }));
    setNewColumnTitle('');
  }

  function handleDragEnd(result) {
    const { source, destination, draggableId, type } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    if (type === 'COLUMN') {
      dispatch(
        columnsReordered({
          boardId,
          sourceIndex: source.index,
          destinationIndex: destination.index,
        })
      );
      return;
    }

    dispatch(
      cardMoved({
        cardId: draggableId,
        sourceColumnId: source.droppableId,
        destinationColumnId: destination.droppableId,
        sourceIndex: source.index,
        destinationIndex: destination.index,
      })
    );
  }

  return (
    <div className="page board-page">
      <div className="board-header">
        <Link to="/" className="back-link">
          ← Boards
        </Link>
        <EditableTitle
          as="h1"
          className="page-title"
          value={board.title}
          onSave={(title) => dispatch(boardRenamed({ id: boardId, title }))}
        />
      </div>

      <FilterBar
        text={filterText}
        label={filterLabel}
        onChange={handleFilterChange}
        matching={stats.matching}
        total={stats.total}
      />

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board-scroll">
          <Droppable droppableId="board" direction="horizontal" type="COLUMN">
            {(provided) => (
              <div className="column-list" ref={provided.innerRef} {...provided.droppableProps}>
                {board.columnIds.map((columnId, index) => (
                  <Column
                    key={columnId}
                    columnId={columnId}
                    index={index}
                    filterText={filterText}
                    filterLabel={filterLabel}
                    onOpenCard={setOpenCardId}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <form className="add-column-form" onSubmit={handleAddColumn}>
            <input
              className="input"
              placeholder="New column"
              value={newColumnTitle}
              onChange={(event) => setNewColumnTitle(event.target.value)}
              aria-label="New column name"
            />
            <button type="submit" className="button button-primary">
              Add column
            </button>
          </form>
        </div>
      </DragDropContext>

      {openCard && <CardModal key={openCard.id} cardId={openCard.id} onClose={closeModal} />}
    </div>
  );
}
