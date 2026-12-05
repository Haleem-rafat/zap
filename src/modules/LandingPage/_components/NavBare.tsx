import { Button } from '@UI/index';
import { ReactSVG } from 'react-svg';
import { motion, useCycle, AnimatePresence } from 'framer-motion';
import main_landing_page_zap_logo from '@assets/icons/main_landing_page_zap_logo.svg';
import { RxHamburgerMenu } from 'react-icons/rx';
import { IoMdClose } from 'react-icons/io';
import { Link } from 'react-router-dom';
import { ROUTES } from '@constants/routes';

export default function NavBare() {
  const navItems = ['About us', 'Services', 'Pricing'];
  const [isOpen, toggleOpen] = useCycle(false, true);

  const onRouteClick = (e, { name, route }) => {
    const anchor = document.querySelector(route);
    anchor.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
      inline: 'nearest',
    });
  };

  return (
    <div className="fixed left-0 right-0 top-0 z-50 w-full bg-white/30 px-4 pb-4 pt-6 backdrop-blur-md md:px-[6.5rem]">
      <div className="mx-auto hidden max-w-[1440px] items-center justify-between lg:flex">
        <ReactSVG src={main_landing_page_zap_logo} />
        <ul className="flex cursor-pointer items-center gap-4 whitespace-nowrap">
          {navItems?.map((e) => (
            <a key={e} href={`#${e}`} onClick={onRouteClick as any}>
              <li className="cursor-pointer font-medium hover:text-primary-Variant">{e}</li>
            </a>
          ))}
          <a href="#contact us" onClick={onRouteClick as any}>
            <Button className="ml-4 h-[48px] w-[157px]">Contact us </Button>
          </a>
          <Link to={ROUTES.SUPPLIES_DASHBOARD}>
            <Button variant="secondary" className="h-[48px] w-[157px]">
              Dashboard
            </Button>
          </Link>
        </ul>
      </div>
      <div>
        <div className="flex  items-center justify-between  lg:hidden">
          <img className="w-60" src={main_landing_page_zap_logo} />
          <div onClick={() => toggleOpen()} style={{ cursor: 'pointer', zIndex: 999 }}>
            <div className="">
              {isOpen ? <IoMdClose size={30} /> : <RxHamburgerMenu size={30} />}
            </div>
          </div>
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="bg-black50 fixed left-0 top-0 h-screen w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => toggleOpen()}
              style={{ zIndex: 998 }}
            />
          )}
        </AnimatePresence>
        <motion.div
          className="fixed left-0 top-0 h-screen bg-white/80 backdrop-blur-md"
          initial={false}
          animate={{ x: isOpen ? 0 : '-100%' }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          style={{ width: '207px', zIndex: 999 }}>
          <div className="px-4">
            <img className="mt-4" src={main_landing_page_zap_logo} />
            <ul className="flex flex-col gap-5 whitespace-nowrap  pt-8 text-start">
              {navItems?.map((e) => (
                <a key={e} href={`#${e}`} onClick={onRouteClick as any}>
                  <li
                    onClick={() => {
                      toggleOpen();
                    }}
                    key={e}
                    className="cursor-pointer font-medium hover:text-primary-Variant">
                    {e}
                  </li>
                </a>
              ))}
              <a href="#contact us" onClick={onRouteClick as any}>
                <Button className=" h-[48px] w-[157px]">Contact us </Button>
              </a>
              <Link to={ROUTES.SUPPLIES_DASHBOARD}>
                <Button variant="secondary" className="h-[48px] w-[157px]">
                  Dashboard
                </Button>
              </Link>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
