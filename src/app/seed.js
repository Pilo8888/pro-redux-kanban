import { boardAdded, cardAdded } from './sharedActions';

export function seedDemoBoard(store) {
  const action = store.dispatch(boardAdded('Portfolio project'));
  const [todo, doing, done] = action.payload.columns.map((column) => column.id);

  store.dispatch(
    cardAdded({
      columnId: todo,
      title: 'Write the README',
      description: 'Explain when to use Context and when to use Redux.',
      label: 'blue',
    })
  );
  store.dispatch(cardAdded({ columnId: todo, title: 'Add dark mode', label: 'purple' }));
  store.dispatch(
    cardAdded({
      columnId: doing,
      title: 'Drag and drop cards',
      description: 'Use react-beautiful-dnd for cards and columns.',
      label: 'orange',
    })
  );
  store.dispatch(cardAdded({ columnId: done, title: 'Set up Redux Toolkit', label: 'green' }));
}
