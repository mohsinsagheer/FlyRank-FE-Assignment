import * as React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outlined' | 'ghost' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

interface CardSectionProps extends React.HTMLAttributes<HTMLDivElement> { }

const VARIANT_CLASSES = {
  default: 'bg-card border border-border shadow-sm',
  outlined: 'bg-transparent border border-border',
  ghost: 'bg-muted/50',
  glass: 'glass',
};

const PADDING_CLASSES = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export function Card({
  variant = 'default',
  padding = 'md',
  hover = false,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        'rounded-xl overflow-hidden',
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        hover
          ? 'transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer'
          : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = '', children, ...props }: CardSectionProps) {
  return (
    <div className={['mb-4', className].join(' ')} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className = '',
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={['text-lg font-semibold tracking-tight text-foreground', className].join(' ')}
      {...props}
    >
      {children}
    </h2>
  );
}

export function CardDescription({ className = '', children, ...props }: CardSectionProps) {
  return (
    <p className={['text-sm text-muted-foreground mt-1', className].join(' ')} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ className = '', children, ...props }: CardSectionProps) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className = '', children, ...props }: CardSectionProps) {
  return (
    <div className={['mt-4 flex items-center gap-3', className].join(' ')} {...props}>
      {children}
    </div>
  );
}

export default Card;
