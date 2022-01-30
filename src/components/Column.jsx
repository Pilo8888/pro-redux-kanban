import { useDispatch, useSelector } from 'react-redux';
import { Draggable, Droppable } from 'react-beautiful-dnd';
import { columnRenamed, deleteColumn, selectColumnById } from '../features/columns/columnsSlice';
import { selectVisibleCards } from '../selectors/boardSelectors';
import Card from './Card';
import AddCardForm from './AddCardForm';
import EditableTitle from './EditableTitle';

export default function Column({ columnId, index, filterText, filterLabel, onOpenCard }) {
  const dispatch = useDispatch();
  const column = useSelector((state) => selectColumnById(state, columnId));
  const cards = useSelector((state) =>
    selectVisibleCards(state, columnId, filterText, filterLabel)
  );

  const isFiltering = Boolean(filterText) || filterLabel !== 'all';

  function handleDelete() {
    const message = column.cardIds.length
      ? `Delete "${column.title}" and its ${column.cardIds.length} card(s)?`
      : `Delete "${column.title}"?`;
    if (window.confirm(message)) {
      dispatch(deleteColumn(columnId));
    }
  }

  return (
    <Draggable draggableId={columnId} index={index}>
      {(provided, snapshot) => (
        <section
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`column ${snapshot.isDragging ? 'column-dragging' : ''}`}
        >
          <header className="column-header" {...provided.dragHandleProps}>
            <EditableTitle
              as="h2"
              className="column-title"
              value={column.title}
              onSave={(title) => dispatch(columnRenamed({ id: columnId, title }))}
            />
            <span className="column-count">{column.cardIds.length}</span>
            <button
              type="button"
              className="icon-button"
              onClick={handleDelete}
              aria-label={`Delete column ${column.title}`}
            >
              ✕
            </button>
          </header>

          <Droppable droppableId={columnId} type="CARD">
            {(dropProvided, dropSnapshot) => (
              <div
                ref={dropProvided.innerRef}
                {...dropProvided.droppableProps}
                className={`card-list ${dropSnapshot.isDraggingOver ? 'card-list-over' : ''}`}
              >
                {cards.map((card, cardIndex) => (
                  <Card
                    key={card.id}
                    card={card}
                    index={cardIndex}
                    isDragDisabled={isFiltering}
                    onOpen={onOpenCard}
                  />
                ))}
                {dropProvided.placeholder}
              </div>
            )}
          </Droppable>

          <AddCardForm columnId={columnId} />
        </section>
      )}
    </Draggable>
  );
}
