import app_store from '@assets/img/app_store.svg';
import play_store from '@assets/img/play_store.svg';
import ready_visuals from '@assets/img/ready_visuals.svg';
import Ellipse_ready from '@assets/img/Ellipse_ready.svg';
import { ReactSVG } from 'react-svg';

export default function GetStarted() {
  return (
    <div className="relative mx-auto mb-14 max-w-[1280px] bg-[#F8F9FF]">
      <ReactSVG className="absolute right-0" src={Ellipse_ready} />
      <div className="flex items-center justify-between p-14">
        <img src={ready_visuals} />
        <div>
          <h1 className="text-5xl font-medium">Ready to get started?</h1>
          <p className="pt-5 text-2xl">
            Seize the Future at Your Fingertips <br></br>Download Our App Today!
          </p>
          <div className="mt-10 flex gap-6">
            <ReactSVG src={app_store} />
            <ReactSVG src={play_store} />
          </div>
        </div>
      </div>
    </div>
  );
}
