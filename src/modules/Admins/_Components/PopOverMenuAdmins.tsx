import * as Popover from '@radix-ui/react-popover';
import { SetStateAction, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BiDotsVerticalRounded, BiSolidError } from 'react-icons/bi';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { AxiosError } from 'axios';
import { ICustomError } from '@app/api/api-types';
import { HiOutlinePencil } from 'react-icons/hi2';
import { IadminList } from '@servicesTypes/admin.types';
import { BsFillTrash3Fill } from 'react-icons/bs';
import { Button, MainModal } from '@UI/index';
import { useToast } from '@/shadecn/components/ui/use-toast';

export default function PopOverMenuAdmins({
  setOpenAdminsSheet,
  admin,
}: {
  admin: IadminList;
  setOpenAdminsSheet: React.Dispatch<SetStateAction<boolean>>;
}) {
  const dispatch = useDispatch();
  const [showDeletModal, setShowDeleteModal] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';
  const { toast } = useToast();

  const [, setSearchParams] = useSearchParams();

  const handelDeleteTask = () => {
    ('');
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
              setOpenAdminsSheet(true);
              setSearchParams({ adminId: admin._id });
            }}
            className="flex items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold hover:bg-slate-100 ">
            <HiOutlinePencil size={20} />
            <p>Edit admin</p>
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            type="button"
            className="flex cursor-pointer items-center gap-x-2 rounded-2xl p-2 text-sm font-semibold text-red-500 hover:bg-slate-100">
            <BsFillTrash3Fill size={20} />
            <p>Delete admin</p>
          </button>
        </Popover.Content>
      </Popover.Root>

      <MainModal open={showDeletModal} onClose={() => setShowDeleteModal(false)}>
        <div className=" text-center">
          <BiSolidError className="mx-auto text-red-500" size={80} />
          <div className="text-center">
            <h1 className="pb-2 pt-6 text-xl font-semibold">Delete admin?</h1>
            <p className="text-base font-semibold">Are you sure you want to delete this admin?</p>
            <p className="text-base font-bold">{`" ${'subject'} "`}</p>
          </div>
          <div className="flex gap-x-6 py-6">
            <Button
              type="button"
              loading={isLoading}
              onClick={() => handelDeleteTask()}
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
