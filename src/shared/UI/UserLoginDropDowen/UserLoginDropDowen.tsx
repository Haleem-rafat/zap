import ArrowD from '@assets/icons/arrow-d.svg';
import { IoMdSettings } from 'react-icons/io';
import { RiLogoutCircleRFill } from 'react-icons/ri';
import { ReactSVG } from 'react-svg';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import authService from '@services/auth.service';
import { useTranslation } from 'react-i18next';
import { TbLogout2 } from 'react-icons/tb';
import { MainAvatar } from '..';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shadecn/components/ui/dropdown-menu';

interface IUserLoginDropDowenProps {
  name: string;
  email: string;
  imag?: string;
}

export default function UserLoginDropDowen({
  name,
  imag,
  email,
}: IUserLoginDropDowenProps): JSX.Element {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';
  const navigate = useNavigate();
  return (
    <div className="mx-5 px-2 py-1">
      <div className="flex items-center gap-x-3">
        <div>
          <MainAvatar src={imag} size="xl" name={name} />
        </div>
        <div className="cursor-pointer">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-x-3 ">
                <div className="text-start">
                  <p className="font-semibold capitalize text-Grey-900">{name}</p>
                  <p className=" text-Grey-500">{email}</p>
                </div>
                <ReactSVG className="mr-2" src={ArrowD} />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="">
              <DropdownMenuItem key="Settings">
                <div
                  onClick={() => navigate(ROUTES.PROFILE)}
                  className="flex  w-full items-center justify-start gap-4  text-base">
                  <IoMdSettings size={20} />
                  <p>Profile</p>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem key="Log out">
                <div
                  onClick={() => {
                    window.location.reload();
                    authService.logout();
                  }}
                  className="flex w-full items-center justify-start gap-4   text-base">
                  <TbLogout2 size={20} />
                  <p>Sign out</p>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
