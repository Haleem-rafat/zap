import { Button } from '@UI/index';
import classNames from 'classnames';
import { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { ControllerRenderProps, FieldValues } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { BiCloudUpload } from 'react-icons/bi';
import { BsFillTrash3Fill } from 'react-icons/bs';
import TostMessage from '@UI/Toast/TostMessage';
import { toast } from 'react-toastify';
import { truncateString } from '@app/utils/truncateString';
import { cn } from '@/shadecn/lib/utils';
import { Progress } from '@/shadecn/components/ui/progress';
import { FormItem, FormMessage } from '@/shadecn/components/ui/form';

interface MainIMediaListUploadProps {
  hint?: string;
  textButton?: string;
  field?: ControllerRenderProps<FieldValues, string>;
  api: any;
  disabled?: boolean;
}

export default function MainIMediaListUpload({
  field,
  hint,
  textButton,
  api,
  disabled = false,
}: MainIMediaListUploadProps): React.ReactNode {
  const [media, setMedia] = useState<string[]>([]);
  const [fileRejections, setfileRejections] = useState<string | any[]>(null);
  const [isLoading, setLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState(13);
  const [filePreviews, setFilePreviews] = useState([]);

  useEffect(() => {
    if (field?.value) {
      setFilePreviews(field?.value);
      setMedia(field?.value);
    }
  }, [field?.value?.length >= 0]);

  useEffect(() => {
    field?.onChange(media);
  }, [media]);

  const { getRootProps, getInputProps, open } = useDropzone({
    accept: {
      'image/png': ['.png'],
      'image/jpg': ['.jpg', '.jpeg'],
      'video/mp4': ['.mp4', '.m4a'],
      'video/mov': ['.mov'],
    },
    multiple: true,
    noClick: true,

    onDrop(acceptedFiles, fileRejections) {
      if (fileRejections.length > 0) {
        setfileRejections('Some files were rejected. Please check the file types.');
      }

      handleFileDrop(acceptedFiles);
    },
  });
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const handleFileDrop = async (acceptedFiles) => {
    setLoading(true);
    setfileRejections('');

    try {
      const cloudURLPromises = acceptedFiles.map(async (file) => {
        const cloudURL = await api(file);
        return cloudURL;
      });
      const cloudURLArray = await Promise.all(cloudURLPromises);
      const filePreviewPromises = acceptedFiles.map(
        async (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = async (e) => {
              const name = file.name;
              const preview = e.target.result as string;
              resolve({ name, preview });
            };
            reader.readAsDataURL(file);
          })
      );
      const filePreviewArray = await Promise.all(filePreviewPromises);
      const mediaList = acceptedFiles.map((file, index) => ({
        type: file.type.startsWith('image') ? 'IMAGE' : 'VIDEO',
        url: cloudURLArray[index],
      }));

      setFilePreviews((prevFilePreviews) => [...prevFilePreviews, ...mediaList]);
      setMedia((prevmediaList) => [...prevmediaList, ...mediaList]);
    } catch (error) {
      const errorList = [error.response?.data?.localizedMessage[lang]] || ["Something went wrong'"];
      toast.error(<TostMessage toastTitle="Attention!" errorList={errorList} />);
      setfileRejections(errorList);
    } finally {
      setLoading(false);
    }
  };

  const deleteFilePreview = (index) => {
    // Create copies of filePreviews and media arrays
    const newFilePreviews = [...filePreviews];
    const newMedia = [...media];

    // Remove the item at the specified index from both arrays
    newFilePreviews.splice(index, 1);
    newMedia.splice(index, 1);

    // Update both states with the new arrays
    setFilePreviews(newFilePreviews);
    setMedia(newMedia);
  };

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => setProgress(100), 900);
      return () => clearTimeout(timer);
    } else {
      setProgress(0);
    }
  }, [isLoading]);

  return (
    <FormItem className={cn({ 'pointer-events-none opacity-50': disabled })}>
      <div>
        {isLoading ? (
          <div className="flex h-[160px] w-full animate-pulse cursor-wait items-center justify-center rounded-lg border border-placeholder  ">
            <div className="mx-auto w-[90%] text-center">
              <p className="text-sm font-semibold text-primary-Variant">Uploading...</p>
              <Progress value={progress} className="my-1 w-full" />
              <p className="text-sm  text-primary-Variant">This might takes a few seconds.</p>
            </div>
          </div>
        ) : filePreviews?.length > 0 ? (
          <div>
            {filePreviews?.map((preview, index) => (
              <div
                key={index}
                className="my-1 flex  items-center justify-between gap-y-1 rounded-lg bg-gray-100 px-4 py-1">
                <a href={preview?.url} target="_blank" rel="noreferrer">
                  <p>
                    {`${truncateString(preview?.url, 30)} - ${preview?.type}` ||
                      `Attachments ${index + 1}`}
                  </p>
                </a>
                <button type="button" onClick={() => deleteFilePreview(index)}>
                  <BsFillTrash3Fill size={20} className="text-red-500" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div
            onClick={open}
            className={classNames(
              { 'border-red-500': fileRejections },
              'border-gray-disable group flex h-[160px] w-full cursor-pointer flex-row items-center justify-center gap-5 rounded-lg border p-4 transition-all duration-100 ease-in-out hover:border-primary hover:text-primary'
            )}>
            <div {...getRootProps({})}>
              <div>
                <input {...getInputProps()} />
                <div
                  className={classNames(
                    { 'text-red-500': fileRejections },
                    'text-black-darker text-sm first-letter:capitalize group-hover:text-primary'
                  )}>
                  <BiCloudUpload size={40} className="mx-auto" />
                  Drag images here or click to browse
                </div>
                <span className="text-[10px] text-gray-500 first-letter:capitalize">{hint}</span>
              </div>
            </div>
          </div>
        )}

        {filePreviews?.length > 0 && (
          <Button
            className="w-fit p-0 pt-2 text-sm font-semibold"
            onClick={open}
            loading={false}
            isHeight={false}
            type="button"
            variant="tertiary">
            {textButton}
          </Button>
        )}
      </div>
      <p className="text-[0.8rem] font-medium text-red-500">{fileRejections}</p>
      <FormMessage />
    </FormItem>
  );
}
