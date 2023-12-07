import classNames from 'classnames';
import React from 'react';
import { ReactSVG } from 'react-svg';
import checkCircle from '@assets/icons/check-Circle.svg';

interface IStepperProps {
  active: number;
  stepperDate: any[];
}

enum StepState {
  DEFAULT,
  SELECTED,
  FINISHED,
}

const Stepper: React.FC<IStepperProps> = ({ stepperDate, active }) => {
  return (
    <div className="flex overflow-x-scroll  rounded-lg  bg-stone-200 p-2 py-4">
      {stepperDate.map((e, index) => {
        const stepState =
          index < active
            ? StepState.FINISHED
            : index === active
            ? StepState.SELECTED
            : StepState.DEFAULT;

        return (
          <div key={index} className="flex  ">
            <div className="flex max-w-max gap-2 ">
              {stepState === StepState.FINISHED ? (
                <div>
                  <ReactSVG src={checkCircle} />
                </div>
              ) : (
                <div
                  className={classNames(
                    'flex h-6 w-6 items-center justify-center rounded-full pt-0.5',
                    { 'bg-primary-Variant text-white': stepState === StepState.SELECTED },
                    {
                      'bg-secondary  text-white': stepState !== StepState.SELECTED,
                    }
                  )}>
                  {index + 1}
                </div>
              )}
              <div className={classNames('max-w-max')}>{e?.name}</div>
            </div>
            <div
              className={classNames(
                'mx-2 my-auto border-t-2 border-t-placeholder ',
                { hidden: index === stepperDate.length - 1 },
                { 'min-w-[22px]': stepperDate.length >= 3 },
                { 'min-w-[70px]': stepperDate.length <= 2 }
              )}></div>
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
