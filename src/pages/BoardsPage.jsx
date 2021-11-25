import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { boardAdded, boardRenamed, deleteBoard } from '../features/boards/boardsSlice';
import { selectBoardSummaries } from '../selectors/boardSelectors';
import EditableTitle from '../components/EditableTitle';

export default function BoardsPage() {
  const dispatch = useDispatch();
  const boards = useSelector(selectBoardSummaries);
  const [newTitle, setNewTitle] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;

    dispatch(boardAdded(title));
    setNewTitle('');
  }

  function handleDelete(board) {
    if (window.confirm(`Delete board "${board.title}" and everything on it?`)) {
      dispatch(deleteBoard(board.id));
    }
  }

  return (
    <div className="page boards-page">
      <h1 className="page-title">Your boards</h1>

      <form className="new-board-form" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="New board name"
          value={newTitle}
          onChange={(event) => setNewTitle(event.target.value)}
          aria-label="New board name"
        />
        <button type="submit" className="button button-primary">
          Create board
        </button>
      </form>

      {boards.length === 0 ? (
        <p className="empty-message">No boards yet. Create one above.</p>
      ) : (
        <ul className="board-grid">
          {boards.map((board) => (
            <li key={board.id} className="board-tile">
              <EditableTitle
                as="h2"
                className="board-tile-title"
                value={board.title}
                onSave={(title) => dispatch(boardRenamed({ id: board.id, title }))}
              />
              <p className="board-tile-meta">
                {board.columnCount} columns · {board.cardCount} cards
              </p>
              <div className="board-tile-actions">
                <Link to={`/board/${board.id}`} className="button button-primary">
                  Open
                </Link>
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => handleDelete(board)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
