import { Button } from '@UI/index';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';
import { Input } from '@/shadecn/components/ui/input';

export default function Admins() {
  const [openAdminsSheet, setOpenAdminsSheet] = useState(false);
  const [isloading, setIsLoading] = useState(false);
  const form = useForm();

  const handelOnSubmit = (values) => {
    setIsLoading(true);
    console.log(values);
  };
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
            <div className="relative h-[calc(100vh-100px)] pt-5">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handelOnSubmit)}>
                  <FormField
                    key="firstName"
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter first name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    key="lastName"
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter last name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    key="email"
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    key="password"
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="Enter password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="absolute bottom-0 w-full  ">
                    <Button type="submit" className="h-[48px]">
                      + Add
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
