import upArrow from '@assets/icons/up-arrow-icon.svg';
import dawenArrow from '@assets/icons/dawen-arrow-icon.svg';
import { ReactSVG } from 'react-svg';
import classNames from 'classnames';

export default function AnalyticsCards({ name, icon, number, isUp, total, canAccess }) {
  return (
    <div
      className={classNames(
        'flex flex-grow items-center  justify-between rounded-lg bg-white px-4 py-6',
        { hidden: !canAccess }
      )}>
      <div className="flex gap-4">
        <ReactSVG src={icon} />
        <div className="opacity-70">
          <p className="text-xl font-extrabold">{number}</p>
          <p className="text-sm font-normal">{name}</p>
        </div>
      </div>
      <div>
        <p className={classNames('flex', { 'justify-start ': !isUp }, { 'justify-end': isUp })}>
          <ReactSVG src={isUp ? upArrow : dawenArrow} />
        </p>
        <p
          className={classNames(
            'pt-2 text-sm font-bold',
            { ' text-success': isUp },
            { 'text-error': !isUp }
          )}>
          {isUp ? '+' : '-'}
          {total}%
        </p>
      </div>
    </div>
  );
}
