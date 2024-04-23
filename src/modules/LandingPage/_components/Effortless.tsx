import { ReactSVG } from 'react-svg';
import Effortless_img_left from '@assets/img/Effortless_img_left.svg';
import Effortless_img_right from '@assets/img/Effortless_img_right.svg';
import ZAP_name_style from '@assets/img/ZAP_name_style.svg';

export default function Effortless() {
  return (
    <div className="group relative mb-14 flex h-[693px] justify-between">
      <ReactSVG
        className="absolute left-0 opacity-40 duration-300 ease-in-out group-hover:opacity-100"
        src={Effortless_img_left}
      />
      <ReactSVG
        className="absolute right-0 opacity-40 duration-300 ease-in-out group-hover:opacity-100"
        src={Effortless_img_right}
      />
      <div className="mx-auto flex max-w-[1440px] items-center py-24 text-center">
        <div className="max-w-[560px]">
          <h1 className="text-[#181830]">
            Effortless<br></br> procurement with
            <ReactSVG className="flex justify-center pt-2" src={ZAP_name_style} />
          </h1>
          <p className="mt-8 text-lg font-light">
            Introducing our groundbreaking Medical Ecommerce App, designed exclusively for clinics
            and doctors, providing seamless access to essential supplies. Experience unparalleled
            convenience in sourcing medical equipment, pharmaceuticals, and supplies, tailored to
            the unique needs of your practice. Revolutionize your procurement process today with our
            innovative solution, ensuring efficiency, reliability, and quality at your fingertips.
          </p>
        </div>
      </div>
    </div>
  );
}
