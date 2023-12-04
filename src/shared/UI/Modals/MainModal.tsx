import classNames from 'classnames';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shadecn/components/ui/dialog';

interface IProps {
  open: boolean;
  onClose?: () => any;

  className?: string;

  title?: string;
  trigger?: React.ReactNode;
  children: React.ReactNode;
}
export default function MainModal({
  title,
  open,
  onClose,
  trigger,
  children,
  className,
}: IProps): React.ReactElement {
  return (
    <Dialog onOpenChange={(): void => open && onClose()} open={open}>
      <DialogTrigger>{trigger}</DialogTrigger>
      <DialogContent className="!rounded-2xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className={(classNames('max-h-[80dvh] overflow-auto p-3'), className)}>
            {children}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
