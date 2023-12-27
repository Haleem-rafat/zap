import { Stepper } from '@UI/index';
import { IResponsePayload } from '@app/api/api-types';
import productService from '@services/product.service';
import {
  IItemProduct,
  IProductBundelStoredData,
  IProductListBundle,
  IProductListItems,
} from '@servicesTypes/product.type';
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import useSWR, { KeyedMutator } from 'swr';
import ProductBundleForm from './ProductBundleForm';
import SelectProductBundle from './SelectProductBundle';
import AdminFormSkeleton from '@/modules/Admins/_Components/AdminFormSkeleton';

interface IAddProductBundleProps {
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  productMutate:
    | KeyedMutator<IResponsePayload<IProductListItems>>
    | KeyedMutator<IProductListBundle>;
}

export default function AddProductBundle({
  setOpenProductSheet,
  productMutate,
}: IAddProductBundleProps): JSX.Element {
  const [searchParams] = useSearchParams();
  const productIdPrams = searchParams.get('productId');
  const { productId } = useParams();
  const stepperDate = [{ name: 'Bundel info' }, { name: 'Product items' }];

  console.log('====================================');
  console.log(productIdPrams);
  console.log(productId);
  console.log('====================================');

  const [productsBundleData, setProductsBundleData] = useState<IProductBundelStoredData | null>(
    null
  );
  const [step, setStep] = useState<number>(0);

  const prevStep = (): void => {
    setStep((prevIndex) => (prevIndex < 1 ? step : step - 1));
  };
  const nextStep = (): void => {
    setStep((prevIndex) => (prevIndex > 2 ? step : step + 1));
  };

  const {
    data: productIdByIdData,
    isLoading: productIdIsLoading,
    mutate: productIdMutate,
  } = useSWR(
    ['product-by-id', productIdPrams || productId],
    () =>
      (productIdPrams || productId) &&
      productService
        .productById(productIdPrams || productId)
        .then(({ payload }) => payload?.data as IProductListBundle)
  );

  useEffect(() => {
    if (productIdByIdData && (productIdPrams || productId)) {
      setProductsBundleData({
        titleAr: productIdByIdData?.title?.ar,
        titleEn: productIdByIdData?.title?.en,
        descriptionEn: productIdByIdData?.description?.en,
        descriptionAr: productIdByIdData?.description?.ar,
        quantityInStock: productIdByIdData?.quantityInStock,
        price: productIdByIdData?.price,
        currency: productIdByIdData?.currency,
        images: productIdByIdData?.images,
        video: productIdByIdData?.video,
        itemProducts: productIdByIdData?.itemProducts?.map((e) => e?._id),
      });
    }
  }, [productIdByIdData]);

  useEffect(() => {
    productIdMutate();
  }, [productIdPrams, productId]);

  const componentsSteps = [
    <ProductBundleForm
      key="ProductBundleForm"
      nextStep={nextStep}
      productsBundleData={productsBundleData}
      setProductsBundleData={setProductsBundleData}
      setOpenProductSheet={setOpenProductSheet}
    />,
    <SelectProductBundle
      key="SelectProductBundle"
      nextStep={nextStep}
      prevStep={prevStep}
      productsBundleData={productsBundleData}
      setProductsBundleData={setProductsBundleData}
      setOpenProductSheet={setOpenProductSheet}
      productMutate={productMutate}
    />,
  ];

  if (productIdIsLoading && !productsBundleData) return <AdminFormSkeleton />;

  const renderContent = () => {
    if (productIdPrams) {
      if (
        (productsBundleData && !productIdPrams) ||
        (!productsBundleData && !productIdPrams) ||
        (productsBundleData && productIdPrams)
      ) {
        return componentsSteps[step] ?? componentsSteps[0];
      }
    } else {
      if (
        (productsBundleData && !productId) ||
        (!productsBundleData && !productId) ||
        (productsBundleData && productId)
      ) {
        return componentsSteps[step] ?? componentsSteps[0];
      }
    }

    return <AdminFormSkeleton />;
  };

  return (
    <div className="h-[calc(100vh)] overflow-hidden">
      <Stepper active={step} stepperDate={stepperDate} />
      <div className="h-[calc(100vh-200px)]">{renderContent()}</div>
    </div>
  );
}
