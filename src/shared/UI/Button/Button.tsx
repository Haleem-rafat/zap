import { ReactComponent as LoadingIcon } from '@assets/icons/loading.svg';
import React from 'react';
import { cn } from '@/shadecn/lib/utils';

interface ButtonProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'success' | 'warning';
  loading?: boolean;
  disable?: boolean;
  isHeight?: boolean;
  className?: string;
  [x: string]: any;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  loading = false,
  disable = false,
  className,
  children,
  ...props
}) => {
  return (
    <button
      type="button"
      className={cn(
        'text-base font-semibold ',
        'cursor-pointer select-none whitespace-nowrap',
        'transition-all duration-100 ease-in-out',
        'flex w-full flex-row items-center justify-center gap-3 rounded-full px-3 py-2 disabled:cursor-default',
        'first-letter:capitalize',
        {
          'bg-primary-Variant text-white  ': variant === 'primary',
          ' text-primary outline outline-[1.5px] outline-primary hover:shadow-md active:shadow-none':
            variant === 'secondary',
          'bg-white text-primary underline': variant === 'tertiary',
        },
        {
          'pointer-events-none opacity-70': disable || loading,
          'text-gray-disable outline-gray-disable pointer-events-none bg-white':
            disable && variant === 'secondary',
          'pointer-events-none cursor-not-allowed bg-gray-500 text-white':
            disable && variant === 'primary',
        },
        className
      )}
      {...props}>
      {!!loading && (
        <span className="animate-spin">
          <LoadingIcon
            className={cn({
              'stroke-primary': variant !== 'primary' && !disable,
              'stroke-white': variant === 'primary' && !disable,
              'stroke-gray-disable': disable,
            })}
          />
        </span>
      )}
      {children}
    </button>
  );
};

export default Button;
