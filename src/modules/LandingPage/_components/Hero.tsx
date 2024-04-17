import { ReactSVG } from 'react-svg';
import hero_iphone_img from '@assets/img/hero_iphone_img.svg';
import app_store from '@assets/img/app_store.svg';
import play_store from '@assets/img/play_store.svg';

export default function Hero() {
  return (
    <div className="relative mt-28 overflow-hidden bg-gradient-to-b from-[#6FC4D1] via-[#559FE0] to-[#767AF0] px-[110px]">
      {/* oval one */}
      <div
        style={{
          width: '1035.9px',
          height: '1030.224px',
          flexShrink: ' 0',
          borderRadius: '1035.9px',
          opacity: '0.0361',
          background: '#FFF',
          position: 'absolute',
          bottom: '64%',
          right: '79%',
        }}></div>
      {/* oval two */}
      <div
        style={{
          width: '1480.5px',
          height: '1471.492px',
          flexShrink: ' 0',
          borderRadius: '1480.5px',
          opacity: '0.0458',
          background: '#FFF',
          position: 'absolute',
          bottom: '43%',
          right: '62%',
        }}></div>
      {/* oval three */}
      <div
        style={{
          width: '2018.7px',
          height: '2006.743px',
          flexShrink: ' 0',
          borderRadius: '12018.7px',
          opacity: '0.0507',
          background: '#FFF',
          position: 'absolute',
          bottom: '14%',
          right: '47%',
        }}></div>
      <div className="mx-auto flex h-[53.313rem] max-w-[1440px] items-center justify-between gap-4 px-[104px]">
        <div className="text-white">
          <h1 className=" text-6xl font-semibold">Discover Your Glow</h1>
          <p className="mt-7 whitespace-nowrap text-[40px] font-normal">
            Shop Premium Medical Cosmetics with<br></br> ZAP - Where Beauty Meets Science!
          </p>
          <p className="mt-8 text-sm font-bold">Download our app</p>
          <div className="mt-6 flex gap-3.5">
            <ReactSVG src={app_store} />
            <ReactSVG src={play_store} />
          </div>
        </div>
        <div>
          <img src={hero_iphone_img} />
        </div>
      </div>
    </div>
  );
}
