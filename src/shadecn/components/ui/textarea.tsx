import * as React from 'react';

import { cn } from '@/shadecn/lib/utils';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[60px] w-full px-6 py-3 text-sm  ring-0',
          'rounded-3xl border border-placeholder placeholder:text-placeholder ',
          ' bg-transparent  shadow-sm',
          'focus-visible:ring-altMain focus-within:ring-0 focus:border-placeholder focus-visible:outline-none focus-visible:ring-0',
          ' disabled:cursor-not-allowed disabled:opacity-50',
          'dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
