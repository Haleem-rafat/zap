import * as Popover from '@radix-ui/react-popover';
import { ICategoryList } from '@servicesTypes/category.types';
import { Dispatch, SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { BiDotsVerticalRounded } from 'react-icons/bi';
import { HiOutlinePencil } from 'react-icons/hi2';
import { useSearchParams } from 'react-router-dom';
import classNames from 'classnames';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

interface IPopOverMenuRolesProps {
  Category: ICategoryList;
  setOpenCategorySheet: Dispatch<SetStateAction<boolean>>;
}

export default function PopOverMenuCategory({
  Category,
  setOpenCategorySheet,
}: IPopOverMenuRolesProps): JSX.Element {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const [, setSearchParams] = useSearchParams();

  const canUpdate = usePermission({
    role: EPermissionRole.CATEGORIES,
    action: EPermissionAction.UPDATE,
  });
  return (
    <>
      <Popover.Root>
        <Popover.Trigger>
          <button type="button">
            <BiDotsVerticalRounded size={30} />
          </button>
        </Popover.Trigger>
        <Popover.Content className="z-[99] flex w-fit flex-col gap-y-2 rounded-2xl bg-white p-2 shadow">
          <button
            type="button"
            onClick={() => {
              setSearchParams({ categoryId: Category._id });
              setOpenCategorySheet(true);
            }}
            className={classNames(
              'flex items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold hover:bg-slate-100 ',
              { hidden: !canUpdate }
            )}>
            <HiOutlinePencil size={20} />
            <p>Edit category</p>
          </button>
        </Popover.Content>
      </Popover.Root>
    </>
  );
}
