import * as React from 'react';
import { GoEye } from 'react-icons/go';
import { PiEyeClosedBold } from 'react-icons/pi';

import { cn } from '@/shadecn/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    return (
      <div className="relative">
        <input
          type={type === 'password' ? (showPassword ? 'text' : 'password') : 'text'} // Toggle between text and password
          className={cn(
            'group flex h-[48px] w-full rounded-3xl border border-placeholder bg-white px-6 py-3 text-sm ring-0 transition-colors placeholder:text-placeholder',
            'focus-visible:ring-altMain focus-within:ring-0 focus:border-placeholder focus-visible:outline-none focus-visible:ring-0',
            'file:border-0 file:bg-transparent file:text-sm file:font-medium',
            ' disabled:cursor-not-allowed disabled:opacity-50',
            'dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300',
            className
          )}
          ref={ref}
          {...props}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="text-grayParagraph1 absolute right-3 top-1/2 -translate-y-1/2 transform cursor-pointer ">
            {showPassword ? <GoEye /> : <PiEyeClosedBold />}
          </button>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
