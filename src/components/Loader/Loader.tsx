export default function Loader() {
  return (
    <div
      className="flex min-h-52 items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-app-accent" />
    </div>
  );
}
