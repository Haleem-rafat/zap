import { Button, MainModal, TostMessage } from '@UI/index';
import { ICustomError, IResponsePayload } from '@app/api/api-types';
import * as Popover from '@radix-ui/react-popover';
import rolesService from '@services/roles.service';
import { IRoleList } from '@servicesTypes/role.types';
import { AxiosError } from 'axios';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BiDotsVerticalRounded, BiSolidError } from 'react-icons/bi';
import { BsFillTrash3Fill } from 'react-icons/bs';
import { HiOutlinePencil } from 'react-icons/hi2';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { KeyedMutator } from 'swr';
import classNames from 'classnames';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

interface IRole {
  name: string;
  _id: string;
}
interface IPopOverMenuRolesProps {
  role: IRole;
  roleMutate: KeyedMutator<IResponsePayload<IRoleList[]>>;

  setOpenRolesSheet: Dispatch<SetStateAction<boolean>>;
}

export default function PopOverMenuRoles({
  role,
  roleMutate,
  setOpenRolesSheet,
}: IPopOverMenuRolesProps): JSX.Element {
  const [showDeletModal, setShowDeleteModal] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const [, setSearchParams] = useSearchParams();

  const canUpdate = usePermission({
    role: EPermissionRole.ADMIN_ROLES,
    action: EPermissionAction.UPDATE,
  });
  const canDelete = usePermission({
    role: EPermissionRole.ADMIN_ROLES,
    action: EPermissionAction.DELETE,
  });

  const handelDeleteTask = async (roleId) => {
    setLoading(true);
    rolesService
      .deleteRoles(roleId)
      .then(() => {
        setOpenRolesSheet(false);
        setSearchParams({});
        roleMutate();
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setLoading(false);
      });
  };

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
              setSearchParams({ roleId: role._id });
              setOpenRolesSheet(true);
            }}
            className={classNames(
              'flex items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold hover:bg-slate-100 ',
              { hidden: !canUpdate }
            )}>
            <HiOutlinePencil size={20} />
            <p>Edit role</p>
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            type="button"
            className={classNames(
              'flex cursor-pointer items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold text-red-500 hover:bg-slate-100',
              { hidden: !canDelete }
            )}>
            <BsFillTrash3Fill size={20} />
            <p>Delete role</p>
          </button>
        </Popover.Content>
      </Popover.Root>

      <MainModal open={showDeletModal} onOpenChange={() => setShowDeleteModal(false)}>
        <div className=" text-center">
          <BiSolidError className="mx-auto text-red-500" size={80} />
          <div className="text-center">
            <h1 className="pb-2 pt-6 text-xl font-semibold">Delete role?</h1>
            <p className="text-base font-semibold">Are you sure you want to delete this role?</p>
            <p className="text-base font-bold">{`" ${role.name} "`}</p>
          </div>
          <div className="flex gap-x-6 py-6">
            <Button
              type="button"
              loading={isLoading}
              onClick={() => handelDeleteTask(role._id)}
              variant="primary">
              Yes, Delete
            </Button>
            <Button type="button" onClick={() => setShowDeleteModal(false)} variant="secondary">
              Keep it
            </Button>
          </div>
        </div>
      </MainModal>
    </>
  );
}
