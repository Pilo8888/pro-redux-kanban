const STORAGE_KEY = 'redux-kanban:state';

export function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
}

function saveState(state) {
  try {
    const { boards, columns, cards } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ boards, columns, cards }));
  } catch {
  }
}

export const persistMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  saveState(store.getState());
  return result;
};
