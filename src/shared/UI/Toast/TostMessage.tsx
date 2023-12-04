export interface IErrorListMessageProps {
  errorList?: string[];
  key?: string;
  toastTitle?: string;
  toastDescription?: JSX.Element | string;
}

export default function TostMessage({
  errorList,
  key,
  toastTitle,
  toastDescription,
}: IErrorListMessageProps): JSX.Element {
  return (
    <div className="w-full text-primary">
      {toastTitle}
      <div className="text-[#313033]">
        {toastDescription ? (
          toastDescription
        ) : (
          <ul key={key} className="flex list-inside list-disc flex-col gap-1 text-start">
            {Array.isArray(errorList) ? (
              errorList.map((error) => (
                <li className="text-[#313033]" key={error}>
                  {error}
                </li>
              ))
            ) : (
              <li className="text-[#313033]">{errorList}</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
