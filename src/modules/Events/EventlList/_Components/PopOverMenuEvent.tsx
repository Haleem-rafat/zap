import * as Popover from '@radix-ui/react-popover';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import { HiOutlinePencil } from 'react-icons/hi2';
import { generatePath, useNavigate, useSearchParams } from 'react-router-dom';
import classNames from 'classnames';
import { MdOutlineRemoveRedEye } from 'react-icons/md';
import { ROUTES } from '@constants/routes';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

interface PopOverMenuEventProps {
  eventId: string;
  setOpenEventSheet: Dispatch<SetStateAction<boolean>>;
}

export default function PopOverMenuEvent({
  eventId,
  setOpenEventSheet,
}: PopOverMenuEventProps): JSX.Element {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const navigate = useNavigate();
  const [, setSearchParams] = useSearchParams();

  const canUpdate = usePermission({
    role: EPermissionRole.EVENTS,
    action: EPermissionAction.UPDATE,
  });

  return (
    <>
      <Popover.Root>
        <Popover.Trigger>
          <button type="button" className="text-white">
            <BiDotsVerticalRounded size={40} />
          </button>
        </Popover.Trigger>
        <Popover.Content className="z-[99] flex w-fit flex-col gap-y-2 rounded-2xl bg-white p-2 shadow">
          <button
            type="button"
            onClick={() => {
              setOpenEventSheet(true);
              setSearchParams({ eventId });
            }}
            className={classNames(
              'flex items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold hover:bg-slate-100 ',
              { hidden: !canUpdate }
            )}>
            <HiOutlinePencil size={20} />
            <p>Edit event</p>
          </button>
          <button
            type="button"
            onClick={() => {
              navigate(generatePath(ROUTES.EVENT_EVENT_DETAILS, { eventId }));
            }}
            className={classNames(
              'flex items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold hover:bg-slate-100 '
            )}>
            <MdOutlineRemoveRedEye size={20} />
            <p>View details</p>
          </button>
        </Popover.Content>
      </Popover.Root>
    </>
  );
}
