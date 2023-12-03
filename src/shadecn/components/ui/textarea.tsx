import * as React from 'react';

import { cn } from '@/shadecn/lib/utils';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[60px] w-full rounded-md border border-slate-200 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-gray-placeholder focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-placeholder disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-placeholder dark:placeholder:text-gray-placeholder dark:focus-visible:ring-gray-placeholder',
          'focus:border-none focus:outline-none focus:ring-0 focus:ring-transparent focus:ring-offset-0 focus:ring-offset-transparent',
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
