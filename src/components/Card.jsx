import { Draggable } from 'react-beautiful-dnd';

export default function Card({ card, index, isDragDisabled, onOpen }) {
  return (
    <Draggable draggableId={card.id} index={index} isDragDisabled={isDragDisabled}>
      {(provided, snapshot) => (
        <article
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`card ${snapshot.isDragging ? 'card-dragging' : ''}`}
          onClick={() => onOpen(card.id)}
          onKeyDown={(event) => event.key === 'Enter' && onOpen(card.id)}
        >
          {card.label !== 'none' && <span className={`card-label label-${card.label}`} />}
          <h3 className="card-title">{card.title}</h3>
          {card.description && <p className="card-description">{card.description}</p>}
        </article>
      )}
    </Draggable>
  );
}
