import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cardDeleted, cardUpdated, selectCardById } from '../features/cards/cardsSlice';
import { LABELS } from '../utils/labels';

export default function CardModal({ cardId, onClose }) {
  const dispatch = useDispatch();
  const card = useSelector((state) => selectCardById(state, cardId));

  const [form, setForm] = useState(() => ({
    title: card.title,
    description: card.description,
    label: card.label,
  }));

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!card) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) return;

    dispatch(cardUpdated({ id: cardId, changes: { ...form, title } }));
    onClose();
  }

  function handleDelete() {
    if (window.confirm(`Delete "${card.title}"?`)) {
      dispatch(cardDeleted({ cardId, columnId: card.columnId }));
      onClose();
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="card-modal-title" className="modal-title">
          Edit card
        </h2>
        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Title</span>
            <input
              className="input"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              autoFocus
            />
          </label>

          <label className="field">
            <span>Description</span>
            <textarea
              className="input"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>Label</span>
            <select className="input" name="label" value={form.label} onChange={handleChange}>
              {LABELS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>

          <div className="modal-actions">
            <button type="button" className="button button-danger" onClick={handleDelete}>
              Delete
            </button>
            <span className="spacer" />
            <button type="button" className="button button-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button button-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
