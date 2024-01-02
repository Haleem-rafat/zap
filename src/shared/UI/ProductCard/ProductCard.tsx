import { Button, MainModal, TostMessage } from '@UI/index';
import { ICustomError } from '@app/api/api-types';
import i18n from '@app/locales/i18n';
import { truncateString } from '@app/utils/truncateString';
import offersService from '@services/offers.service';
import { AxiosError } from 'axios';
import { useState } from 'react';
import { MdDelete } from 'react-icons/md';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

interface IProductCardProps {
  productId: string;
  discount?: number;
  discountType?: string;
  image: string;
  title: string;
  price?: number;
  currency?: string;
  priceAfterDiscount?: number;
  offerProductMutate?: any;
  isDelete?: boolean;
}

export default function ProductCard({
  productId,
  discount,
  discountType,
  image,
  title,
  price,
  priceAfterDiscount,
  currency,
  offerProductMutate,
  isDelete = false,
}: IProductCardProps) {
  const lang = i18n.language as 'en' | 'ar';
  const { offerId } = useParams();
  const [openDeleteModel, setOpenDeleteModel] = useState(false);
  const [isloading, setIsloading] = useState(false);

  const handelOnDelete = (id) => {
    const body = {
      products: [id],
    };
    setIsloading(true);
    offersService
      .deleteProductsInOfferDetails(offerId, body)
      .then(() => {
        setOpenDeleteModel(false);
        offerProductMutate();
      })
      .catch((error: AxiosError<ICustomError>) => {
        if (error.response?.data) {
          const errorList = [error.response?.data?.localizedMessage[lang]];
          toast.error(<TostMessage errorList={errorList} />);
        } else toast.error(<TostMessage errorList={['Something went wrong']} />);
      })
      .finally(() => {
        setIsloading(false);
      });
  };

  return (
    <div className="relative mt-2 min-h-[210px] w-[203px] rounded-xl bg-white p-2 shadow">
      {discount && (
        <div className="absolute left-3 top-3 flex h-[20px] w-fit items-center justify-center rounded-full bg-[#FC9803] px-1 text-xs text-white">
          {discount} {discountType === 'percentage' ? '%' : currency}
        </div>
      )}
      {isDelete && (
        <div
          onClick={() => setOpenDeleteModel(true)}
          className="absolute right-3 top-3  cursor-pointer rounded-full bg-red-500 text-white">
          <MdDelete size={20} className="m-1" />
        </div>
      )}
      <div className="mb-2.5 h-[122px] w-[187px] rounded-lg bg-gray-500">
        <img className="h-full w-full rounded-lg object-cover" src={image} />
      </div>
      <div>
        <p className="h-[36px] text-clip text-sm font-medium">{truncateString(title, 50)}</p>
        <div className="flex items-center gap-x-2 pt-2 text-sm">
          <p className=" font-semibold text-primary-Variant">
            {priceAfterDiscount} {currency}
          </p>
          <p className="font-light text-placeholder line-through">
            {price} {currency}
          </p>
        </div>
      </div>
      <div>
        <MainModal open={openDeleteModel} onOpenChange={() => setOpenDeleteModel(false)}>
          <div>
            <p className="pb-5 text-center text-2xl">
              Are you sure you want to remove this product from this offer?
            </p>
            <div className="flex items-center gap-5 ">
              <Button loading={isloading} onClick={() => handelOnDelete(productId)}>
                yes, I want
              </Button>
              <Button variant="secondary" onClick={() => setOpenDeleteModel(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </MainModal>
      </div>
    </div>
  );
}
