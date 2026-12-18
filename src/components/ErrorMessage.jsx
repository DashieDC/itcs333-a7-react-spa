export default function ErrorMessage({ onRetry }) {
    return (
      <div role="alert" className="card">
        <p className="error">Something went wrong. The items could not be loaded.</p>
        <button type="button" onClick={onRetry}>Try again</button>
      </div>
    );
  }