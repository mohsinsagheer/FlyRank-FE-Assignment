interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  label?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
  xl: 'h-16 w-16 border-4',
};

export function LoadingSpinner({
  size = 'md',
  label = 'Loading…',
  className = '',
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={['flex flex-col items-center justify-center gap-3', className].join(' ')}
    >
      <div
        className={[
          'animate-spin rounded-full',
          'border-primary-200 border-t-primary-600',
          SIZE_MAP[size],
        ].join(' ')}
        aria-hidden="true"
      />
      <span className="text-sm text-muted-foreground sr-only">{label}</span>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LoadingSpinner size="lg" label="Loading page…" />
    </div>
  );
}

export default LoadingSpinner;
