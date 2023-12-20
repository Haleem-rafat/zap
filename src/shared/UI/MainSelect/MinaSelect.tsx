import classNames from 'classnames';
import React, { useEffect, useState } from 'react';
import { ControllerRenderProps, FieldValues } from 'react-hook-form';
import Select, { DropdownIndicatorProps, components } from 'react-select';
import { ReactSVG } from 'react-svg';
import ArrowDownIcon from 'src/assets/icons/dropdown-Indicator-icon.svg';
import { selectStyles } from './MinaSelect.styles';
import { cn } from '@/shadecn/lib/utils';
import { FormControl, FormItem, FormLabel, FormMessage } from '@/shadecn/components/ui/form';

export interface IOption {
  label: string | JSX.Element;
  value: string;
}
interface IMinaSelectProps {
  label?: string;
  placeholder: string;
  field?: ControllerRenderProps<FieldValues, string>;
  options?: string[] | IOption[];
  isMulti?: boolean;
  validationRules?: any;
  isLoading?: boolean;
  disabled?: boolean;
  [x: string]: unknown;
}

const DropdownIndicator = (props: DropdownIndicatorProps<unknown, true>): React.JSX.Element => {
  return (
    <components.DropdownIndicator {...props}>
      <ReactSVG src={ArrowDownIcon} />
    </components.DropdownIndicator>
  );
};

const MinaSelect: React.FC<IMinaSelectProps> = ({
  label,
  field,
  placeholder,
  options,
  isMulti,
  isLoading,
  validationRules,
  disabled,
  ...inputProps
}) => {
  const [value, setValue] = useState<IOption | IOption[]>(field?.value ?? null);

  const isMaxSelected = (): boolean =>
    Array.isArray(field?.value) &&
    validationRules?.maxSelected &&
    field?.value.length >= validationRules?.maxSelected;

  useEffect(() => {
    field?.onChange(value || null);
  }, [value]);
  console.log('====================================');
  console.log(value);
  console.log(field?.value?.label);
  console.log('====================================');

  return (
    <FormItem className={cn({ 'pointer-events-none px-2 opacity-50': disabled })}>
      <FormLabel className="text-black-font text-sm font-semibold">{label}</FormLabel>
      <FormControl
        className={classNames('rounded-3xl ring-1 ring-placeholder', 'focus-within:outline-none ')}>
        <Select
          {...field}
          styles={selectStyles}
          defaultValue={value}
          options={options}
          isOptionDisabled={isMaxSelected}
          placeholder={placeholder || 'Choose an option'}
          isMulti={validationRules?.isMultipleSelectionAllowed ?? isMulti}
          isLoading={isLoading}
          isDisabled={disabled}
          components={{ DropdownIndicator }}
          classNames={{
            control: () =>
              classNames(
                'outline-none',
                'w-full p-4',
                'rounded-xl',
                'text-base font-normal text-black-font',
                ' caret-secondary'
              ),
            placeholder: () => 'text-sm font-normal !text-gray-placeholder',
            menu: () => isMaxSelected() && '[&_*]:opacity-70 pointer-events-none',
          }}
          onChange={(value: IOption): void => {
            setValue(value);
          }}
          closeMenuOnSelect={!isMulti}
          {...inputProps}
        />
      </FormControl>
      {/* <FormMessage /> */}
    </FormItem>
  );
};

export default MinaSelect;
