import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { cardAdded } from '../features/cards/cardsSlice';

export default function AddCardForm({ columnId }) {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    dispatch(cardAdded({ columnId, title: trimmed }));
    setTitle('');
  }

  if (!isOpen) {
    return (
      <button type="button" className="add-card-button" onClick={() => setIsOpen(true)}>
        + Add a card
      </button>
    );
  }

  return (
    <form className="add-card-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Card title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        onKeyDown={(event) => event.key === 'Escape' && setIsOpen(false)}
        autoFocus
      />
      <div className="form-actions">
        <button type="submit" className="button button-primary">
          Add
        </button>
        <button type="button" className="button button-ghost" onClick={() => setIsOpen(false)}>
          Cancel
        </button>
      </div>
    </form>
  );
}
