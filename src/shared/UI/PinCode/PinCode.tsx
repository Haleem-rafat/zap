import classNames from 'classnames';
import React, { useRef } from 'react';

interface IPinCodeProps {
  length: number;
  pinCode: string;
  setPinCode: React.Dispatch<React.SetStateAction<string>>;
  isInvalid: boolean;
}

const PinCode: React.FC<IPinCodeProps> = ({ length, pinCode, setPinCode, isInvalid }) => {
  const inputRef = useRef([]);

  const handlePinInput = (e) => {
    const { value } = e.target;

    if (value) {
      const numberRegex = /^\d+$/;
      if (!numberRegex.test(value)) {
        return;
      }
      setPinCode((code) => {
        if (code.length === 6) {
          return code;
        }
        if (value.length === 1 && code.length < 5) {
          inputRef.current[code.length + 1].focus();
        }

        return code + value.toString();
      });
    } else
      setPinCode((code) => {
        const _code = code.slice(0, -1);
        if (_code.length > 0) inputRef.current[_code.length - 1].focus();
        return _code;
      });
  };

  const handlePaste = (e): void => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').trim();
    const formattedPastedData = pastedData.replace(/\D/g, '').slice(0, length); // Remove non-digits and limit to the length
    if (formattedPastedData.length > 0) {
      setPinCode(formattedPastedData);
      for (let i = 0; i < formattedPastedData.length; i++) {
        if (inputRef.current[i]) {
          inputRef.current[i].value = formattedPastedData[i];
        }
      }
      // Set focus to the next empty input field, if available
      const nextEmptyInput = inputRef.current[formattedPastedData.length];
      if (nextEmptyInput) {
        nextEmptyInput.focus();
      }
    }
  };

  return (
    <div className="mx-auto flex flex-row gap-3">
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          type="text"
          maxLength={1}
          autoFocus={i === 0}
          onKeyUp={(e) => {
            if (e.code === 'Backspace' && i > 0) if (!pinCode[i]) inputRef.current[i - 1]?.focus();
          }}
          onPaste={i === 0 ? handlePaste : undefined}
          value={pinCode[i] || ''}
          ref={(el) => (inputRef.current[i] = el)}
          onChange={handlePinInput}
          className={classNames(
            '!border-1 h-[64px] w-[62px] rounded-[15px] !border-solid bg-transparent p-0 text-center text-[2rem] font-bold focus:border-placeholder focus:outline-0 focus:ring-0',
            { 'border-placeholder': !isInvalid, 'border-error': isInvalid }
          )}
        />
      ))}
    </div>
  );
};

export default PinCode;
