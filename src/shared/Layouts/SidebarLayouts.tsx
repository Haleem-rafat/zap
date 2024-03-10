import { ReactComponent as MainZapicon } from '@assets/icons/main_zap_icon.svg';
import { ROUTES } from '@constants/routes';
import classNames from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import { Dispatch, SetStateAction, useState } from 'react';
import { BsBoxSeam, BsCalendar4Event } from 'react-icons/bs';
import { IoAnalyticsSharp, IoSettingsOutline } from 'react-icons/io5';
import { LiaUsersCogSolid } from 'react-icons/lia';
import { LuUserCheck2 } from 'react-icons/lu';
import { RiArrowDropDownLine, RiHospitalLine } from 'react-icons/ri';
import {
  TbCategory,
  TbClipboardList,
  TbDiscount2,
  TbLayersSubtract,
  TbUsers,
} from 'react-icons/tb';
import { NavLink } from 'react-router-dom';
import { MdOutlineAddBusiness } from 'react-icons/md';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

interface ISidebarLayoutsProps {
  isSidebarOpen: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

export default function SidebarLayouts({ isSidebarOpen, setSidebarOpen }: ISidebarLayoutsProps) {
  const navItems = [
    {
      label: 'Supplies',
      nsetedtabs: [
        {
          label: 'Dashboard',
          link: ROUTES.SUPPLIES_DASHBOARD,
          icon: <IoAnalyticsSharp size={20} />,
          canAccess: true,
        },
        {
          label: 'Users',
          link: ROUTES.SUPPLIES_USERS,
          icon: <TbUsers size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.USERS,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Clinics',
          link: ROUTES.SUPPLIES_CLINICS,
          icon: <RiHospitalLine size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.CLINICS,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Orders',
          link: ROUTES.SUPPLIES_ORDERS,
          icon: <TbClipboardList size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.ORDERS,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Category',
          link: ROUTES.SUPPLIES_CATEGORY,
          icon: <TbCategory size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.CATEGORIES,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Products',
          link: ROUTES.SUPPLIES_PRODUCT,
          icon: <BsBoxSeam size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.PRODUCTS,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Offers',
          link: ROUTES.SUPPLIES_OFFERS,
          icon: <TbDiscount2 size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.PRODUCTS,
            action: EPermissionAction.READ,
          }),
        },
      ],
    },
    {
      label: 'Event',
      nsetedtabs: [
        {
          label: 'Category',
          link: ROUTES.EVENT_CATEGORY,
          icon: <TbCategory size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.EVENTS,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Event list',
          link: ROUTES.EVENT_EVENT_LIST,
          icon: <BsCalendar4Event size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.EVENTS,
            action: EPermissionAction.READ,
          }),
        },
      ],
    },
    {
      label: 'Markting',
      nsetedtabs: [
        {
          label: 'Category',
          link: ROUTES.MARKETING_CATEGORY,
          icon: <TbCategory size={20} />,
          canAccess: true,
        },
        {
          label: 'Sub category',
          link: ROUTES.MARKETING_SUB_CATEGORY,
          icon: <TbLayersSubtract size={20} />,
          canAccess: true,
        },
        {
          label: 'Services',
          link: ROUTES.MARKETING_SERVICE,
          icon: <MdOutlineAddBusiness size={20} />,
          canAccess: true,
        },
      ],
    },
  ];

  const navItemsManagment = [
    {
      label: 'Management',
      nsetedtabs: [
        {
          label: 'Roles',
          link: ROUTES.ROLES,
          icon: <LuUserCheck2 size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.ADMIN_ROLES,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Admins',
          link: ROUTES.ADMINS,
          icon: <LiaUsersCogSolid size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.ADMINS,
            action: EPermissionAction.READ,
          }),
        },
        {
          label: 'Setting',
          link: ROUTES.SETTING,
          icon: <IoSettingsOutline size={20} />,
          canAccess: usePermission({
            role: EPermissionRole.ADMINS,
            action: EPermissionAction.READ,
          }),
        },
      ],
    },
  ];
  const [dropdownState, setDropdownState] = useState({
    Supplies: true,
    Event: true,
    Markting: true,
  });

  const toggleDropdown = (label) => {
    setDropdownState((prevState) => ({
      ...prevState,
      [label]: !prevState[label],
    }));
  };
  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <AnimatePresence>
      {isSidebarOpen ? (
        <>
          <div onClick={closeSidebar} className="z-9 fixed inset-0 bg-black opacity-50"></div>
          <motion.aside
            key="sidebar"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className={classNames(
              'flex flex-col bg-white shadow-[4px_0px_20px_0px_rgba(211,211,214,0.06)]',
              'fixed z-10 h-screen w-[270px] overflow-hidden px-6 py-3 lg:static lg:ml-0 lg:w-[270px] lg:translate-x-0 lg:shadow-none'
            )}>
            <MainZapicon className="my-10 min-h-[80px] min-w-[60px] self-center" />
            <div className="no-scrollbar overflow-y-scroll">
              <div className="flex flex-col gap-2  ">
                {navItems.map((nav) => (
                  <div key={nav.label}>
                    <div
                      className={classNames(
                        'flex cursor-pointer pb-4 pt-6 text-start text-lg font-semibold text-primary-Variant'
                      )}
                      onClick={(): void => {
                        toggleDropdown(nav.label);
                      }}>
                      <p className="px-2">{nav.label}</p>
                      <RiArrowDropDownLine
                        className={classNames(
                          'my-1 translate-x-0 rotate-0 delay-100 duration-100',
                          {
                            'rotate-180': dropdownState[nav.label],
                          }
                        )}
                      />
                    </div>
                    <div>
                      <motion.div
                        className="nested-dropdown overflow-hidden"
                        initial={{ opacity: 1, height: 0 }}
                        animate={{
                          height: dropdownState[nav.label] ? 'auto' : '0',
                        }}>
                        {nav?.nsetedtabs?.map((item) => (
                          <NavLink
                            to={item.link}
                            key={item.label}
                            onClick={closeSidebar}
                            className={({ isActive }): string =>
                              classNames(
                                'flex w-[206px] gap-4 overflow-hidden rounded-lg px-6 py-4 text-primary',
                                {
                                  'bg-primary-Variant/20 font-semibold text-primary-Variant ':
                                    isActive,
                                },
                                { hidden: !item.canAccess }
                              )
                            }>
                            {item.icon}
                            {item.label}
                          </NavLink>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
              {navItemsManagment.map((nav) => (
                <div key={nav.label}>
                  <div
                    className={classNames(
                      'flex cursor-pointer justify-between pb-4 pt-6 text-start text-lg font-semibold text-primary-Variant'
                    )}
                    onClick={(): void => {
                      toggleDropdown(nav.label);
                    }}>
                    <p className="px-2">{nav.label}</p>
                    <RiArrowDropDownLine
                      className={classNames('my-1 translate-x-0 rotate-0 delay-100 duration-100', {
                        'rotate-180': dropdownState[nav.label],
                      })}
                    />
                  </div>
                  <div>
                    <motion.div
                      className="nested-dropdown overflow-hidden"
                      initial={{ opacity: 1, height: 0 }}
                      animate={{
                        height: dropdownState[nav.label] ? 'auto' : '0',
                      }}>
                      {nav?.nsetedtabs?.map((item) => (
                        <NavLink
                          to={item.link}
                          key={item.label}
                          onClick={closeSidebar}
                          className={({ isActive }): string =>
                            classNames(
                              'flex w-[206px] gap-4 overflow-hidden rounded-lg px-6 py-4 text-primary',
                              {
                                'bg-primary-Variant/20 font-semibold text-primary-Variant ':
                                  isActive,
                              },
                              { hidden: !item.canAccess }
                            )
                          }>
                          {item.icon}
                          {item.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.aside>
        </>
      ) : (
        <aside
          className={classNames(
            'hidden shrink-0 grow-0 flex-col md:flex ',
            'shadow-[4px_0px_20px_0px_rgba(211,211,214,0.06)]',
            'fixed z-10 h-screen w-[270px] overflow-hidden px-6 py-3 '
          )}>
          <MainZapicon className="my-10 min-h-[80px] min-w-[60px] self-center" />
          <div className="no-scrollbar overflow-y-scroll">
            <div className="flex flex-col gap-2  ">
              {navItems.map((nav) => (
                <div key={nav.label}>
                  <div
                    className={classNames(
                      'flex cursor-pointer pb-4 pt-6 text-start text-lg font-semibold text-primary-Variant'
                    )}
                    onClick={(): void => {
                      toggleDropdown(nav.label);
                    }}>
                    <p className="px-2">{nav.label}</p>
                    <RiArrowDropDownLine
                      className={classNames('my-1 translate-x-0 rotate-0 delay-100 duration-100', {
                        'rotate-180': dropdownState[nav.label],
                      })}
                    />
                  </div>
                  <div>
                    <motion.div
                      className="nested-dropdown overflow-hidden"
                      initial={{ opacity: 1, height: 0 }}
                      animate={{
                        height: dropdownState[nav.label] ? 'auto' : '0',
                      }}>
                      {nav?.nsetedtabs?.map((item) => (
                        <NavLink
                          to={item.link}
                          key={item.label}
                          onClick={closeSidebar}
                          className={({ isActive }): string =>
                            classNames(
                              'flex w-[206px] gap-4 overflow-hidden rounded-lg px-6 py-4 text-primary',
                              {
                                'bg-primary-Variant/20 font-semibold text-primary-Variant ':
                                  isActive,
                              },
                              { hidden: !item.canAccess }
                            )
                          }>
                          {item.icon}
                          {item.label}
                        </NavLink>
                      ))}
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
            {navItemsManagment.map((nav) => (
              <div key={nav.label}>
                <div
                  className={classNames(
                    'flex cursor-pointer pb-4 pt-6 text-start text-lg font-semibold text-primary-Variant'
                  )}
                  onClick={(): void => {
                    toggleDropdown(nav.label);
                  }}>
                  <p className="px-2">{nav.label}</p>
                  <RiArrowDropDownLine
                    className={classNames('my-1 translate-x-0 rotate-0 delay-100 duration-100', {
                      'rotate-180': dropdownState[nav.label],
                    })}
                  />
                </div>
                <div>
                  <motion.div
                    className="nested-dropdown overflow-hidden"
                    initial={{ opacity: 1, height: 0 }}
                    animate={{
                      height: dropdownState[nav.label] ? 'auto' : '0',
                    }}>
                    {nav?.nsetedtabs?.map((item) => (
                      <NavLink
                        to={item.link}
                        key={item.label}
                        onClick={closeSidebar}
                        className={({ isActive }): string =>
                          classNames(
                            'flex w-[206px] gap-4 overflow-hidden rounded-lg px-6 py-4 text-primary',
                            {
                              'bg-primary-Variant/20 font-semibold text-primary-Variant ': isActive,
                            },
                            { hidden: !item.canAccess }
                          )
                        }>
                        {item.icon}
                        {item.label}
                      </NavLink>
                    ))}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}
    </AnimatePresence>
  );
}
