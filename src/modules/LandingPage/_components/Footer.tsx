import { ReactSVG } from 'react-svg';
import logo_footer from '@assets/icons/logo_footer.svg';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import app_store from '@assets/img/app_store.svg';
import play_store from '@assets/img/play_store.svg';

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1440px] px-4 py-8 text-[#10002E] sm:py-16 md:px-[104px]">
      <div className=" flex flex-wrap justify-between gap-3 ">
        <img className="hidden flex-grow sm:block" src={logo_footer} />
        <div className="flex-grow">
          <p className="text-lg font-bold">Company</p>
          <p>About us</p>
          <p>Features</p>
          <p>Pricing</p>
        </div>
        <div className="flex-grow">
          <p className="text-lg font-bold">Contact us</p>
          <div className=" pt-4">+96004999000</div>
          <div className="pt-1 sm:pt-4"> Name@gmail.com</div>
        </div>
        <div className="flex-grow">
          <p className="text-lg font-bold">Follow us</p>
          <div className="flex flex-wrap items-center gap-4 pt-4 ">
            <FaFacebookF size={24} />
            <FaInstagram size={24} />
            <FaXTwitter size={24} />
            <FaYoutube size={24} />
          </div>
        </div>
        <div className="flex flex-grow flex-row gap-4 pt-4 sm:flex-col">
          <img className="w-[140px] sm:w-auto" src={app_store} />
          <img className="w-[140px] sm:w-auto" src={play_store} />
        </div>
      </div>
    </footer>
  );
}
