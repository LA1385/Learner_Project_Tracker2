// Shows a fallback while a route is loading.
export default function Loading() {
  return (
    <div
      role="status"
      className="flex min-h-[50vh] items-center justify-center text-muted"
    >
      <span className="sr-only">Loading...</span>
      <span
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-accent motion-reduce:animate-none"
      />
    </div>
  );
}
