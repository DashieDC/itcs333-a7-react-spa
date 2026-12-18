import { useEffect, useState } from 'react';
import { createItem, fetchItems } from './api';
import AddItemForm from './components/AddItemForm';
import ErrorMessage from './components/ErrorMessage';
import ItemDetail from './components/ItemDetail';
import ItemList from './components/ItemList';
import Loading from './components/Loading';

// add the new item if it's not in the list
function includeItem(items, newItem) {
  const exists = items.some((item) => item.id === newItem.id);
  return exists ? items : [...items, newItem];
}

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selectedId, setSelectedId] = useState(null);
  const [attempt, setAttempt] = useState(0);

  // load items on start and on retry
  useEffect(() => {
    let ignore = false;

    setStatus('loading');
    fetchItems()
      .then((data) => {
        if (ignore) return;
        setItems(data);
        setStatus('ready');
      })
      .catch(() => {
        if (!ignore) setStatus('error');
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  // save the item then refresh the list
  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    try {
      const latest = await fetchItems();
      setItems(includeItem(latest, created));
    } catch {
      setItems((current) => includeItem(current, created));
    }
  }

  const selectedItem = items.find((item) => item.id === selectedId);

  // choose what to show
  let content;
  if (status === 'loading') {
    content = <Loading />;
  } else if (status === 'error') {
    content = <ErrorMessage onRetry={() => setAttempt((n) => n + 1)} />;
  } else if (selectedItem) {
    content = <ItemDetail item={selectedItem} onBack={() => setSelectedId(null)} />;
  } else {
    content = (
      <>
        <ItemList items={items} onSelect={setSelectedId} />
        <AddItemForm onAdd={handleAdd} />
      </>
    );
  }

  return (
    <main className="app">
      <h1>Items</h1>
      {content}
    </main>
  );
}