import classNames from 'classnames';

interface IValidationObject {
  isValid: boolean;
  message: string;
}

interface IPasswordHintsProps {
  passwordValidationObject: { [x: string]: IValidationObject };
}

export default function PasswordHints({
  passwordValidationObject,
}: IPasswordHintsProps): JSX.Element {
  return (
    <ul className="mt-3 grid list-inside list-disc grid-flow-col grid-rows-3 gap-x-8 px-2 text-xs text-primary">
      {
        // eslint-disable-next-line no-shadow
        Object.entries(passwordValidationObject).map(([key, { isValid, message }]) => {
          return (
            <li
              key={key}
              className={classNames('whitespace-nowrap', {
                'font-normal text-primary-Variant': isValid,
              })}>
              {message}
            </li>
          );
        })
      }
    </ul>
  );
}
