import classNames from 'classnames';
import './step.css';
export default function HowDoesWork() {
  const steps = [
    {
      title: 'Install App',
      body: ' Download our app now to access a world of convenience, exclusive deals, andpersonalized healthcare solutions at your fingertips.',
    },
    {
      title: 'Create your account',
      body: 'Sign up to access exclusive discounts, personalized recommendations, and the latestupdates in healthcare. Don`t miss out on the benefits awaiting you!',
    },
    {
      title: 'Start exploring!',
      body: 'Dive into our app to discover a world of convenience, innovation, and personalized care. Start exploring now and experience healthcare like never before!',
    },
  ];
  return (
    <div className="relative mx-auto mb-8 max-w-[1440px] px-4 py-8 sm:py-14 md:mb-14 md:px-[104px]">
      <div className="text-center">
        <h1 className="text-4xl font-semibold text-[#161C2D] sm:text-5xl">How does it work?</h1>
        <p className="pt-4 text-lg text-[#161C2D]/70">Effortless Steps to Navigate Our Platform</p>
      </div>
      <>
        <div className="mt-8 flex flex-wrap items-start justify-center gap-y-5">
          {steps?.map((step, i) => (
            <div key={i} className="step-item">
              <div
                className={classNames(
                  { 'bg-[#D1D3FA]': i === 0 },
                  { 'bg-[#5C60D6]': i === 1 },
                  { 'bg-[#30326D]': i === 2 },
                  'step '
                )}>
                {i + 1}
              </div>
              <div className="text-center ">
                <p className="mt-12 text-xl text-[#161C2D]">{step.title}</p>
                <p className="mt-4 h-[116px] w-[318px] text-[17px] text-[#161C2D]/70">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </>
    </div>
  );
}
