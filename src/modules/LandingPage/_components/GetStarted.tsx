import app_store from '@assets/img/app_store.svg';
import play_store from '@assets/img/play_store.svg';
import ready_visuals from '@assets/img/ready_visuals.svg';
import Ellipse_ready from '@assets/img/Ellipse_ready.svg';
import { ReactSVG } from 'react-svg';

export default function GetStarted() {
  return (
    <div className="relative mx-auto mb-8  max-w-[1280px] bg-[#F8F9FF] md:mb-14">
      <ReactSVG className="absolute right-0" src={Ellipse_ready} />
      <div className=" mx-auto flex flex-wrap items-center justify-between gap-y-10 p-14">
        <img className="mx-0 lg:mx-auto" src={ready_visuals} />
        <div className="mx-0 lg:mx-auto">
          <h1 className="text-4xl  font-medium sm:text-5xl">Ready to get started?</h1>
          <p className="pt-5 text-xl sm:text-2xl">
            Seize the Future at Your Fingertips <br></br>Download Our App Today!
          </p>
          <div className="mt-10 flex gap-6">
            <img className="w-[130px] sm:w-auto" src={app_store} />
            <img className="w-[130px] sm:w-auto" src={play_store} />
          </div>
        </div>
      </div>
    </div>
  );
}
