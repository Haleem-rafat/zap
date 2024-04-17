import { Button } from '@UI/index';
import { ReactSVG } from 'react-svg';
import main_landing_page_zap_logo from '@assets/icons/main_landing_page_zap_logo.svg';

export default function NavBare() {
  const navItems = ['About us', 'Services', 'Pricing'];
  return (
    <div className="fixed left-0 right-0 top-0 z-50 w-full bg-white/30 px-[6.5rem] pb-4 pt-6 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <ReactSVG src={main_landing_page_zap_logo} />
        <ul className="flex items-center gap-4 whitespace-nowrap">
          {navItems?.map((e) => (
            <li key={e} className="cursor-pointer font-medium hover:text-primary-Variant">
              {e}
            </li>
          ))}
          <Button className="ml-4 h-[48px] w-[157px]">Contact us </Button>
        </ul>
      </div>
    </div>
  );
}
