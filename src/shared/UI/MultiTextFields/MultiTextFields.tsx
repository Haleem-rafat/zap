import React, { useEffect, useState } from 'react';
import { ControllerRenderProps, FieldValues } from 'react-hook-form';
import { CiCircleRemove } from 'react-icons/ci';
import { Button } from '..';
import { FormItem } from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';

interface IMultiTextFieldsProps {
  field?: ControllerRenderProps<FieldValues, string>;
  placeholder: string;
}

const MultiTextFields = ({ field, placeholder }: IMultiTextFieldsProps) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [listItems, setListItems] = useState<string[]>([]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleAddItem = () => {
    if (inputValue.trim() !== '') {
      setListItems([...listItems, inputValue]);
      setInputValue('');
    }
  };

  const handleRemoveItem = (index: number) => {
    const updatedListItems = [...listItems];
    updatedListItems.splice(index, 1);
    setListItems(updatedListItems);
  };

  useEffect(() => {
    if (field?.value) {
      setListItems(field?.value);
    }
  }, [field?.value?.length >= 0]);

  useEffect(() => {
    field?.onChange(listItems);
  }, [listItems]);

  return (
    <FormItem>
      <div className="">
        <div className="mb-4 flex w-full items-center gap-5 ">
          <div className="w- flex-grow">
            <Input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder={placeholder}
            />
          </div>
          <Button type="button" className="w-fit" onClick={handleAddItem}>
            Add
          </Button>
        </div>
        <ul className="">
          {listItems.map((item, index) => (
            <li
              key={index}
              className="mb-2 flex items-center justify-between rounded-md bg-gray-100 p-1 px-3">
              <span className="mr-2">{item}</span>
              <button
                type="button"
                onClick={() => handleRemoveItem(index)}
                className="text-red-500">
                <CiCircleRemove size={20} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </FormItem>
  );
};

export default MultiTextFields;
