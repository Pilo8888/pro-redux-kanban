import { useState } from 'react';

export default function EditableTitle({ value, onSave, className = '', as: Tag = 'span' }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  function startEditing() {
    setDraft(value);
    setIsEditing(true);
  }

  function save() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) {
      onSave(trimmed);
    }
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') save();
    if (event.key === 'Escape') setIsEditing(false);
  }

  if (isEditing) {
    return (
      <input
        className={`editable-input ${className}`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={save}
        onKeyDown={handleKeyDown}
        autoFocus
      />
    );
  }

  return (
    <Tag className={`editable-title ${className}`} onClick={startEditing} title="Click to rename">
      {value}
    </Tag>
  );
}
