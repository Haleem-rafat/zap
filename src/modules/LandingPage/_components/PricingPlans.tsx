import Pricing_img from '@assets/img/Pricing_img.svg';

export default function PricingPlans() {
  const bodyData = [
    {
      title: 'Free Delivery',
      body: 'Enjoy hassle-free shipping on all orders!',
    },
    {
      title: 'Exclusive Events',
      body: 'Gain VIP access to special events and promotions.',
    },
    {
      title: 'Tailored Marketing',
      body: 'Receive personalized marketing tailored to your interests.',
    },
    {
      title: 'Irresistible Offers & Bundles',
      body: 'Unlock amazing deals and bundled offers.',
    },
    {
      title: 'Extended Payment Terms',
      body: 'Benefit from longer payment terms for added convenience.',
    },
    {
      title: 'Be the First to Know',
      body: 'Stay ahead with early access to new arrivals and launches!',
    },
  ];

  const dataPrice = [
    {
      price: '165 AED',
      plan: 'One month',
    },
    {
      price: '450 AED',
      plan: '3 month , 150 / month',
    },
    {
      price: '1500 AED',
      plan: '12 month , 150 / month',
    },
  ];
  return (
    <div className="relative mb-14 min-h-[650px] w-full">
      <div className="absolute h-full w-full">
        <img className="absolute h-full w-full object-cover" src={Pricing_img} alt="Pricing" />
        <div className="absolute left-0 top-0 flex h-full w-full justify-center py-20">
          <div className=" text-center text-white">
            <h1 style={{ fontFamily: 'Lato' }} className="text-[88px] font-black">
              Pricing & Plans
            </h1>
            <div className="my-10 flex items-start justify-between gap-6">
              {bodyData?.map((e) => (
                <div className="max-w-[189px]" key={e?.title}>
                  <h1 className="mb-auto text-lg font-extrabold">{e?.title}</h1>
                  <p className="pt-2.5 text-base font-normal">{e?.body}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6">
              {dataPrice?.map((e) => (
                <div
                  key={e?.plan}
                  className="flex flex-grow flex-col items-start px-9 py-5"
                  style={{
                    borderRadius: '16px',
                    background:
                      'linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.13) 68.53%)',
                    backdropFilter: 'blur(16px)',
                  }}>
                  <p className="pb-2 text-4xl font-bold">{e?.price}</p>
                  <p className="text-white/75">{e.plan}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
