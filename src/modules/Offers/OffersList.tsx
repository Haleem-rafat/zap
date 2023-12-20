import { useState } from 'react';
import { Button } from '@UI/index';
import AddOfferSheetContent from './_Components/AddOfferSheetContent';
import { EPermissionAction, EPermissionRole, usePermission } from '@/hooks/usePermission';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';

export default function OffersList() {
  const [openOfferSheet, setOpenOfferSheet] = useState(false);
  const canCreate = usePermission({
    role: EPermissionRole.PRODUCTS,
    action: EPermissionAction.CREATE,
  });
  return (
    <div className="my-10 flex items-center justify-between">
      <h1 className="text-2xl">Offers</h1>
      <div>
        <Button disable={!canCreate} onClick={() => setOpenOfferSheet(true)}>
          + Add new offer
        </Button>
      </div>

      <Sheet open={openOfferSheet} onOpenChange={() => setOpenOfferSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add new offer</SheetTitle>
            <AddOfferSheetContent setOpenOfferSheet={setOpenOfferSheet} />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
