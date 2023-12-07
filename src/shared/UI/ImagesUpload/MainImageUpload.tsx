import { Button } from '@UI/index';

import classNames from 'classnames';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { ControllerRenderProps, FieldValues } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { cn } from '@/shadecn/lib/utils';
import { FormItem, FormLabel, FormMessage } from '@/shadecn/components/ui/form';
import { Avatar, AvatarImage } from '@/shadecn/components/ui/avatar';

interface IMainImageUploadProps {
  title: string;
  hint: string;
  textButton: string;
  field?: ControllerRenderProps<FieldValues, string>;
  allowedFileTypes: string;
  api: any;

  disabled?: boolean;
}
export default function MainImageUpload({
  title,
  field,
  hint,
  textButton,
  allowedFileTypes,
  api,
  disabled = false,
}: IMainImageUploadProps): React.ReactNode {
  const [cloudURL, setCloudURL] = useState('');
  const [isLoading, setLoading] = useState<boolean>(false);
  const [fileRejections, setfileRejections] = useState<string | any[]>(null);

  const { getRootProps, getInputProps, open } = useDropzone({
    accept: {
      'image/png': ['.png'],
      'image/jpg': ['.jpg', '.jpeg'],
      'image/gif': ['.gif'],
      'image/bmp': ['.bmp'],
      'image/svg+xml': ['.svg'],
      'image/tiff': ['.tiff'],
      'image/psd': ['.psd'],
      'image/webp': ['.webp'],
      'image/ico': ['.ico'],
      'image/heif': ['.heif'],
      'image/raw': ['.raw'],
      'image/indd': ['.indd'],
      'image/ai': ['.ai'],
      'image/eps': ['.eps'],
      'application/pdf': ['.pdf'],
    },
    multiple: false,
    noClick: true,

    onDrop(acceptedFiles, fileRejections) {
      if (fileRejections.length > 0) {
        setfileRejections('Some files were rejected. Please check the file types.');
      }
      handleImageDrop(acceptedFiles);
    },
  });

  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'pl';

  const handleImageDrop = async (acceptedFiles) => {
    const filesWithPreview = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: URL.createObjectURL(file),
      })
    );
    setLoading(true);
    setCloudURL('');
    try {
      const file = filesWithPreview[0] as File;
      if (!file) return;

      const cloudURL = await api(file);

      setCloudURL(cloudURL);
      field.onChange(cloudURL);
    } catch (error) {
      setfileRejections('Some files were rejected. Please check the file types.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormItem className={cn({ 'pointer-events-none opacity-50': disabled })}>
      <div className="flex w-full flex-row gap-5">
        <Avatar
          className={classNames('h-20 w-20 outline outline-1 outline-gray-400', {
            'animate-pulse bg-gray-300/50': isLoading,
          })}>
          <AvatarImage src={field?.value} className="" />
        </Avatar>
        <div {...getRootProps({})} className="flex flex-col justify-center  ">
          <FormLabel className="text-sm font-semibold text-black ">{title}</FormLabel>
          <input {...getInputProps()} />
          <span className="text-grayParagraph1 pt-1 text-[10px] first-letter:capitalize">
            {hint}
          </span>
          <Button
            className={classNames({ 'cursor-wait': isLoading }, ' w-fit p-0 text-sm')}
            onClick={open}
            loading={isLoading}
            isHeight={false}
            type="button"
            variant="tertiary">
            {isLoading ? 'Wating for uploading... ' : textButton}
          </Button>
        </div>
      </div>
      <p className="text-[0.8rem] font-medium text-red-500">{fileRejections}</p>
      <FormMessage />
    </FormItem>
  );
}
