import { ReactComponent as MainZapicon } from '@assets/icons/main_zap_icon.svg';
import { ROUTES } from '@constants/routes';
import classNames from 'classnames';
import { BiSolidOffer } from 'react-icons/bi';
import { BsBoxSeam } from 'react-icons/bs';
import { FaHospitalUser, FaUserCheck, FaUserShield, FaUsers } from 'react-icons/fa';
import { IoAnalyticsSharp } from 'react-icons/io5';
import { TbCategory, TbClipboardList } from 'react-icons/tb';
import { CgProfile } from 'react-icons/cg';
import { NavLink } from 'react-router-dom';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

export default function SidebarLayouts() {
  const navItems = [
    {
      label: 'Dashboard',
      link: ROUTES.DASHBOARD,
      icon: <IoAnalyticsSharp size={20} />,
    },
    {
      label: 'Users',
      link: ROUTES.USERS,
      icon: <FaUsers size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.USERS,
        action: EPermissionAction.READ,
      }),
    },
    {
      label: 'Clinics',
      link: ROUTES.CLINiCS,
      icon: <FaHospitalUser size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.CLINICS,
        action: EPermissionAction.READ,
      }),
    },
    {
      label: 'Orders',
      link: ROUTES.ORDERS,
      icon: <TbClipboardList size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.ORDERS,
        action: EPermissionAction.READ,
      }),
    },
    {
      label: 'Category',
      link: ROUTES.CATEGORY,
      icon: <TbCategory size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.CATEGORIES,
        action: EPermissionAction.READ,
      }),
    },
    {
      label: 'Products',
      link: ROUTES.PRODUCT,
      icon: <BsBoxSeam size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.PRODUCTS,
        action: EPermissionAction.READ,
      }),
    },
    {
      label: 'Offers',
      link: ROUTES.OFFERS,
      icon: <BiSolidOffer size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.PRODUCTS,
        action: EPermissionAction.READ,
      }),
    },
  ];
  const navItemsManagment = [
    {
      label: 'Roles',
      link: ROUTES.ROLES,
      icon: <FaUserCheck size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.ADMIN_ROLES,
        action: EPermissionAction.READ,
      }),
    },
    {
      label: 'Admins',
      link: ROUTES.ADMINS,
      icon: <FaUserShield size={20} />,
      canAccess: usePermission({
        role: EPermissionRole.ADMINS,
        action: EPermissionAction.READ,
      }),
    },
    { label: 'Profile', link: ROUTES.PROFILE, icon: <CgProfile size={20} />, canAccess: true },
  ];
  return (
    <aside
      className={classNames(
        ' flex shrink-0 grow-0 flex-col ',
        'shadow-[4px_0px_20px_0px_rgba(211,211,214,0.06)]',
        'fixed z-10 h-screen w-[270px] overflow-hidden px-6 py-3 max-sm:w-[85px]'
      )}>
      <MainZapicon className="my-10 min-h-[80px] min-w-[60px] self-center" />
      <div className="no-scrollbar overflow-y-scroll">
        <div className=" flex flex-col gap-2  ">
          {navItems?.map((item) => (
            <NavLink
              to={item.link}
              key={item.label}
              className={({ isActive }): string =>
                classNames(
                  'flex w-[206px] gap-4 rounded-lg px-6 py-4 text-primary ',
                  { 'bg-primary-Variant/20 font-semibold text-primary-Variant ': isActive },
                  { hidden: !item.canAccess }
                )
              }>
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </div>
        <div>
          <p className="pb-4 pt-6 text-start text-lg font-semibold text-primary-Variant">
            Managment
          </p>
          <div className="flex flex-col gap-2  ">
            {navItemsManagment?.map((item) => (
              <NavLink
                to={item.link}
                key={item.label}
                className={({ isActive }): string =>
                  classNames(
                    'flex w-[206px] gap-4 rounded-lg px-6 py-4 text-primary ',
                    { 'bg-primary-Variant/20 font-semibold text-primary-Variant ': isActive },
                    { hidden: !item.canAccess }
                  )
                }>
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
