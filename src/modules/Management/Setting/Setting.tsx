import PaymentMethod from './_Components/PaymentMethod';
import PlansList from './_Components/PlansList';
import ProductShipping from './_Components/ProductShipping';
import ProfileForm from './_Components/ProfileForm';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

const Setting = () => {
  const canReadProfile = usePermission({
    role: EPermissionRole.ADMINS,
    action: EPermissionAction.READ,
  });

  const canReadPlansList = usePermission({
    role: EPermissionRole.PLANS,
    action: EPermissionAction.READ,
  });

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between pb-5">
        <h1 className="text-2xl font-medium">Setting</h1>
      </div>
      <div className="flex flex-col gap-5 lg:flex-row">
        {canReadProfile && <ProfileForm />}
        <div className="flex-grow">
          <PaymentMethod />
          <ProductShipping />
          {canReadPlansList && <PlansList />}
        </div>
      </div>
    </div>
  );
};

export default Setting;
