type LoadingStateProps = {
  label: string;
  className?: string;
};

export default function LoadingState({
  label,
  className = "min-h-screen",
}: LoadingStateProps) {
  return (
    <main
      aria-busy="true"
      className={`flex items-center justify-center bg-background px-6 py-20 text-center text-foreground-secondary ${className}`}
    >
      <div role="status" className="flex flex-col items-center gap-4">
        <div
          aria-hidden="true"
          className="h-12 w-12 animate-spin rounded-full border-4 border-border border-b-primary"
        />
        <span className="sr-only">{label}</span>
      </div>
    </main>
  );
}
