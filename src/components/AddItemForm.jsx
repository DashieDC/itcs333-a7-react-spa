import { useState } from 'react';

// check the inputs
function validate(name, price) {
  const errors = {};
  if (name.trim() === '') {
    errors.name = 'Please enter a name.';
  }
  if (price.trim() !== '' && !(Number(price) >= 0 && Number.isFinite(Number(price)))) {
    errors.price = 'Price must be a number that is 0 or more.';
  }
  return errors;
}

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    // stop if there are errors
    const newErrors = validate(name, price);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const item = { name: name.trim() };
    if (price.trim() !== '') item.price = Number(price);

    setSaving(true);
    try {
      await onAdd(item);
      // clear the form
      setName('');
      setPrice('');
    } catch {
      setErrors({ form: 'The item could not be saved. Please try again.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>

      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        aria-invalid={Boolean(errors.name)}
      />
      {errors.name && <p className="error" role="alert">{errors.name}</p>}

      <label htmlFor="item-price">Price (optional)</label>
      <input
        id="item-price"
        inputMode="decimal"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        aria-invalid={Boolean(errors.price)}
      />
      {errors.price && <p className="error" role="alert">{errors.price}</p>}

      {errors.form && <p className="error" role="alert">{errors.form}</p>}
      <button type="submit" disabled={saving}>{saving ? 'Adding…' : 'Add item'}</button>
    </form>
  );
}