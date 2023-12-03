import { ISidebarItemProps } from '@UI/SidebarItem/SidebarItem';
import HomeIcon from '@assets/icons/home-icon.svg';
import HorizontalCharIcon from '@assets/icons/horizontal-chart-icon.svg';
import UserIcon from '@assets/icons/user-icon.svg';
import listIcon from '@assets/icons/list-icon.svg';
import { ROUTES } from '@constants/routes';

export const sidebarItems: ISidebarItemProps[] = [
  {
    label: 'Dashboard',
    icon: HomeIcon,
    to: ROUTES.DASHBOARD,
  },
  {
    label: 'Funding Rounds',
    icon: HorizontalCharIcon,
    to: ROUTES.FUNDING_ROUNDS,
  },
  {
    label: 'Investors',
    icon: UserIcon,
    to: ROUTES.INVESTORS,
  },
  {
    label: 'Tasks',
    icon: listIcon,
    to: ROUTES.TASKS,
  },
];
