'use client';

import { addDays } from 'date-fns';

import { CalendarIcon } from '@radix-ui/react-icons';
import * as Popover from '@radix-ui/react-popover';
import moment from 'moment';
import { ControllerRenderProps, FieldValues } from 'react-hook-form';
import { Button } from '@/shadecn/components/ui/button';
import { Calendar } from '@/shadecn/components/ui/calendar';
import { FormItem } from '@/shadecn/components/ui/form';
import { Select } from '@/shadecn/components/ui/select';
import { cn } from '@/shadecn/lib/utils';

interface IMainDatePickerProps {
  placeholder: string;
  disabled?: boolean;
  field?: ControllerRenderProps<FieldValues, string>;
}

const MainDatePicker = ({
  placeholder,
  field,
  disabled = false,
}: IMainDatePickerProps): JSX.Element => {
  return (
    <FormItem className={cn({ 'pointer-events-none w-full opacity-50': disabled })}>
      <Popover.Root>
        <Popover.Trigger asChild>
          <Button
            type="button"
            variant={'outline'}
            className={cn(
              ' h-12 w-full flex-grow justify-start  rounded-full border-placeholder text-left font-normal hover:bg-transparent',
              !field?.value && 'text-muted-foreground'
            )}>
            {field?.value ? (
              moment(field?.value).format('LL')
            ) : (
              <span className="text-placeholder">{placeholder}</span>
            )}
            <CalendarIcon className="ml-auto mr-2 h-4 w-4" />
          </Button>
        </Popover.Trigger>
        <Popover.Content
          align="start"
          className="z-[999] flex w-auto flex-col space-y-2 bg-white p-2">
          <div className="rounded-md border">
            <Calendar
              className="p-3"
              mode="single"
              selected={field?.value}
              onSelect={(value) => {
                field?.onChange(value);
              }}
              initialFocus
            />
          </div>
        </Popover.Content>
      </Popover.Root>
    </FormItem>
  );
};

export default MainDatePicker;
