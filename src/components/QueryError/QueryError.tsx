interface QueryErrorProps {
  message: string;
  retryLabel: string;
  onRetry: () => void;
}

export function QueryError({ message, retryLabel, onRetry }: QueryErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-500/30 bg-app-surface px-4 py-3 text-sm text-app-text"
    >
      {message}{' '}
      <button
        type="button"
        onClick={onRetry}
        className="font-semibold text-app-accent-text underline underline-offset-2"
      >
        {retryLabel}
      </button>
    </div>
  );
}
