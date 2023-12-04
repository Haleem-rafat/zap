import { Button } from '@UI/index';
import { useState } from 'react';
import AdminsForm from './_Components/AdminsForm';
import PopOverMenuAdmins from './_Components/PopOverMenuAdmins';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadecn/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/shadecn/components/ui/sheet';

export default function Admins() {
  const [openAdminsSheet, setOpenAdminsSheet] = useState(false);

  return (
    <div>
      <div className="my-10 flex items-center justify-between">
        <h1 className="text-2xl">Admins</h1>
        <div>
          <Button onClick={() => setOpenAdminsSheet(true)}>+ Add new Admins</Button>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name </TableHead>
            <TableHead>Email </TableHead>
            <TableHead>Role </TableHead>
            <TableHead>State </TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Paid</TableCell>
            <TableCell>Credit Card</TableCell>
            <TableCell>Paid</TableCell>
            <TableCell>Credit Card</TableCell>
            <TableCell>
              <PopOverMenuAdmins setOpenAdminsSheet={setOpenAdminsSheet} />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <Sheet open={openAdminsSheet} onOpenChange={() => setOpenAdminsSheet(false)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Add new admin</SheetTitle>
            <AdminsForm />
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
