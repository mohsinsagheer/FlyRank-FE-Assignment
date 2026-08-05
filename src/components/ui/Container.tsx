import * as React from 'react';

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  center?: boolean;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
};

export function Container({
  size = 'xl',
  center = true,
  className = '',
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={[
        'w-full px-4 sm:px-6 lg:px-8',
        SIZE_CLASSES[size],
        center ? 'mx-auto' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

export default Container;
