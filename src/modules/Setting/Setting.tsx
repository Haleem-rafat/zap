import PaymentMethod from './_Components/PaymentMethod';
import ProductShipping from './_Components/ProductShipping';
import ProfileForm from './_Components/ProfileForm';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';

const Setting = () => {
  const canRead = usePermission({
    role: EPermissionRole.ADMINS,
    action: EPermissionAction.READ,
  });

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl font-medium">Setting</h1>
      </div>
      <div className="flex flex-col gap-5 lg:flex-row">
        {canRead && <ProfileForm />}
        <div className="flex-grow">
          <PaymentMethod />
          <ProductShipping />
        </div>
      </div>
    </div>
  );
};

export default Setting;
