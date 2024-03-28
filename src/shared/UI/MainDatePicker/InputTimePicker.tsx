import { useEffect, useState } from 'react';
import { ControllerRenderProps, FieldValues } from 'react-hook-form';
import { FaRegClock } from 'react-icons/fa';

import { FormItem } from '@/shadecn/components/ui/form';
import { cn } from '@/shadecn/lib/utils';

import './inputTimePicker.css';

interface IInputTimePickerProps {
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  field?: ControllerRenderProps<FieldValues, string>;
}

export default function InputTimePicker({
  className,
  placeholder,
  disabled,
  field,
}: IInputTimePickerProps) {
  const [value, setValue] = useState('');
  useEffect(() => {
    if (field?.value && field.value !== value) {
      setValue(field.value);
    }
  }, [field?.value, value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    if (field?.onChange) {
      field.onChange(newValue);
    }
  };

  return (
    <FormItem className={cn({ 'pointer-events-none  w-full opacity-50': disabled })}>
      <div className="inputfield w-full">
        <input
          id="appt"
          className={cn(
            'group  h-[48px] w-full rounded-3xl border border-placeholder bg-white px-6 py-3 text-sm ring-0 transition-colors placeholder:text-placeholder',
            'focus-visible:ring-altMain focus-within:ring-0 focus:border-placeholder focus-visible:outline-none focus-visible:ring-0',
            'file:border-0 file:bg-transparent file:text-sm file:font-medium',
            ' disabled:cursor-not-allowed disabled:opacity-50',
            'dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300',
            className
          )}
          type="time"
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
        />
        <span className="clock-img">
          <i className="fa fa-clock-o">
            <FaRegClock />
          </i>
        </span>
      </div>
    </FormItem>
  );
}
