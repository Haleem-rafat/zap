import Lottie from 'lottie-react';
import paymnetFaild from '@assets/animations/zap-faild.json';
import { ReactComponent as MainZapicon } from '@assets/icons/main_zap_icon.svg';

const MobileFaild = (): JSX.Element => {
  return (
    <div className=" mx-auto flex max-w-xs flex-col items-center justify-center pb-8">
      <MainZapicon className="my-10 min-h-[80px] min-w-[60px] self-start" />
      <Lottie animationData={paymnetFaild} className="!cursor-default" />
      <p className="mx-auto py-2 text-center text-xl font-medium text-primary">Payment faild</p>
      <p className="text-center text-primary-Variant">
        Sorry, something went wrong. Your payment failed, please try again
      </p>
    </div>
  );
};

export default MobileFaild;
