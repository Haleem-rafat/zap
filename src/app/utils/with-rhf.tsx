import { action } from '@storybook/addon-actions';
import { VFC, ReactNode, FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

const StorybookFormProvider: VFC<{ children: ReactNode }> = ({ children }) => {
  const methods = useForm();
  return (
    <FormProvider {...methods}>
      <form
        className="max-w-md"
        onSubmit={methods.handleSubmit(action('[React Hooks Form] Submit'))}>
        {children}
      </form>
    </FormProvider>
  );
};

export const withRHF =
  (showSubmitButton: boolean) =>
  (Story: FC): any =>
    (
      <StorybookFormProvider>
        <Story />
        {showSubmitButton && <button type="submit">Submit</button>}
      </StorybookFormProvider>
    );
