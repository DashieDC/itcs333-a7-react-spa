export default function ItemDetail({ item, onBack }) {
    // show price with 2 decimals
    const price = typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : 'not set';
  
    return (
      <article className="card">
        <h2>{item.name}</h2>
        <p>{`Price: ${price}`}</p>
        <p>{`Item ID: ${item.id}`}</p>
        <button type="button" onClick={onBack}>Back to list</button>
      </article>
    );
  }