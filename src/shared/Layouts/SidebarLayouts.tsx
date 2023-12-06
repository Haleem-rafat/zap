import { ReactComponent as MainZapicon } from '@assets/icons/main_zap_icon.svg';
import { FaUserCheck, FaUserShield, FaUsers } from 'react-icons/fa';
import { TbCategory, TbLogout2 } from 'react-icons/tb';
import { ROUTES } from '@constants/routes';
import classNames from 'classnames';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Roles', link: ROUTES.ROLES, icon: <FaUserCheck size={20} /> },
  { label: 'Admins', link: ROUTES.ADMINS, icon: <FaUserShield size={20} /> },
  { label: 'Users', link: ROUTES.USERS, icon: <FaUsers size={20} /> },
  { label: 'Category', link: ROUTES.CATEGORY, icon: <TbCategory size={20} /> },
];

export default function SidebarLayouts() {
  return (
    <aside
      className={classNames(
        'flex shrink-0 grow-0 flex-col items-center',
        'shadow-[4px_0px_20px_0px_rgba(211,211,214,0.06)]',
        'fixed h-screen w-[270px] overflow-hidden px-6 py-3 max-sm:w-[85px]'
      )}>
      <MainZapicon className="my-10 h-[80px] w-[60px]" />
      <div className="flex flex-col gap-2 ">
        {navItems?.map((item) => (
          <NavLink
            to={item.link}
            key={item.label}
            className={({ isActive }): string =>
              classNames('flex w-[206px] gap-4 rounded-lg px-6 py-4 text-primary ', {
                'bg-primary-Variant/20 font-semibold text-primary-Variant ': isActive,
              })
            }>
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </div>
      {/* <AnalyticsS /> */}
      <footer className="mb-8 mt-auto text-primary">
        <button type="button" className="flex gap-4">
          <TbLogout2 size={20} />
          Sign out
        </button>
      </footer>
    </aside>
  );
}
