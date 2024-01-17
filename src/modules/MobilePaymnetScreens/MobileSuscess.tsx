import Lottie from 'lottie-react';
import paymnetSucss from '@assets/animations/zap-sucss.json';
import { ReactComponent as MainZapicon } from '@assets/icons/main_zap_icon.svg';

const MobileSuscess = (): JSX.Element => {
  return (
    <div className=" mx-auto flex max-w-xs flex-col items-center justify-center pb-8">
      <MainZapicon className="my-10 min-h-[80px] min-w-[60px] self-start" />
      <Lottie animationData={paymnetSucss} className="!cursor-default" />
      <p className="mx-auto py-2 text-center text-xl font-medium text-primary">Payment success</p>
      <p className="text-center text-primary-Variant">
        Congratulations, your payment has been completed successfully
      </p>
    </div>
  );
};

export default MobileSuscess;
