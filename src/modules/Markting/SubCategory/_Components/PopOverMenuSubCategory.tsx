import * as Popover from '@radix-ui/react-popover';
import { IOptions } from '@servicesTypes/event.types';
import classNames from 'classnames';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import { HiOutlinePencil } from 'react-icons/hi2';
import { useSearchParams } from 'react-router-dom';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

interface PopOverMenuCategoryProps {
  subcategoryOldData: {
    name: string;
    pictureUrl: string;
    marketingServiceCategoryId: IOptions;
  };
  setOldData: Dispatch<
    SetStateAction<{
      name: string;
      pictureUrl: string;
      marketingServiceCategoryId: IOptions;
    }>
  >;
  subCategoryId: string;
  setOpenSubCategorySheet: Dispatch<SetStateAction<boolean>>;
}

export default function PopOverMenuSubCategory({
  subcategoryOldData,
  setOldData,
  subCategoryId,
  setOpenSubCategorySheet,
}: PopOverMenuCategoryProps): JSX.Element {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const [, setSearchParams] = useSearchParams();

  const canUpdate = usePermission({
    role: EPermissionRole.MARKTING_SERVICE_CATEGORY,
    action: EPermissionAction.UPDATE,
  });

  return (
    <>
      <Popover.Root>
        <Popover.Trigger>
          <button type="button">
            <BiDotsVerticalRounded size={40} />
          </button>
        </Popover.Trigger>
        <Popover.Content className="z-[99] flex w-fit flex-col gap-y-2 rounded-2xl bg-white p-2 shadow">
          {!canUpdate && <p>No permission acess</p>}
          <button
            type="button"
            onClick={() => {
              setOpenSubCategorySheet(true);
              setSearchParams({ subCategoryId });
              setOldData(subcategoryOldData);
            }}
            className={classNames(
              'flex items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold hover:bg-slate-100 ',
              { hidden: !canUpdate }
            )}>
            <HiOutlinePencil size={20} />
            <p>Edit sub Category</p>
          </button>
        </Popover.Content>
      </Popover.Root>
    </>
  );
}
