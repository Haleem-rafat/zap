import { ReactSVG } from 'react-svg';
import logo_footer from '@assets/icons/logo_footer.svg';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import app_store from '@assets/img/app_store.svg';
import play_store from '@assets/img/play_store.svg';

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1440px] px-[104px] py-16 text-[#10002E]">
      <div className="flex justify-between">
        <ReactSVG src={logo_footer} />
        <div>
          <p className="text-lg font-bold">Company</p>
          <p>About us</p>
          <p>Features</p>
          <p>Pricing</p>
        </div>
        <div>
          <p className="text-lg font-bold">Contact us</p>
          <div className="pt-4">+96004999000</div>
          <div className="pt-4"> Name23@gmail.com</div>
        </div>
        <div>
          <p className="text-lg font-bold">Follow us</p>
          <div className="flex items-center gap-4 pt-4 ">
            <FaFacebookF size={24} />
            <FaInstagram size={24} />
            <FaXTwitter size={24} />
            <FaYoutube size={24} />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <ReactSVG src={app_store} />
          <ReactSVG src={play_store} />
        </div>
      </div>
    </footer>
  );
}
