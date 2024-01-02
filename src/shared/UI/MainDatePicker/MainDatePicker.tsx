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
  const unixTimestamp = 1703681520;
  const test = moment(field?.value);

  return (
    <FormItem className={cn({ 'pointer-events-none w-full opacity-50': disabled })}>
      <Popover.Root>
        <Popover.Trigger>
          <Button
            type="button"
            variant={'outline'}
            className={cn(
              'h-[48px] w-[330px] justify-start rounded-full border-placeholder font-normal hover:bg-transparent md:w-[443px] ',
              !field?.value && 'text-muted-foreground'
            )}>
            {field?.value ? (
              moment(field?.value).format('LL')
            ) : (
              <span className="text-placeholder">{placeholder}</span>
            )}
            <CalendarIcon className="ml-auto mr-2  h-4 w-4" />
          </Button>
        </Popover.Trigger>
        <Popover.Content
          align="start"
          className="z-[999] flex w-auto flex-col space-y-2 bg-white p-2">
          <Select
            onValueChange={(value) =>
              field?.onChange(addDays(new Date(), parseInt(value)))
            }></Select>
          <div className="rounded-md border">
            <Calendar
              mode="single"
              selected={field?.value}
              onSelect={(value) => field?.onChange(value)}
              initialFocus
            />
          </div>
        </Popover.Content>
      </Popover.Root>
    </FormItem>
  );
};

export default MainDatePicker;
