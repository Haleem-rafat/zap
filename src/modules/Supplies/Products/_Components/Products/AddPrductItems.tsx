import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { Stepper } from '@UI/index';
import useSWR, { KeyedMutator } from 'swr';
import { IResponsePayload } from '@app/api/api-types';
import {
  IProductListBundle,
  IProductListItems,
  IProductStoredData,
} from '@servicesTypes/product.type';
import { useSearchParams } from 'react-router-dom';
import productService from '@services/product.service';
import MeasureForm from '../Measure/MeasureForm';
import CategoryProduct from '../Category/Category';
import ProductForm from './ProductForm';
import AdminFormSkeleton from '@/modules/Management/Admins/_Components/AdminFormSkeleton';

interface IAddPrductItemsProps {
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
  productMutate:
    | KeyedMutator<IResponsePayload<IProductListItems[]>>
    | KeyedMutator<IProductListBundle>;
}

export default function AddPrductItems({
  setOpenProductSheet,
  productMutate,
}: IAddPrductItemsProps): JSX.Element {
  const [searchParams] = useSearchParams();
  const [productsData, setProductsData] = useState<IProductStoredData | null>(null);
  const [step, setStep] = useState<number>(0);

  const productId = searchParams.get('productId');
  const stepperDate = [{ name: 'Item info' }, { name: 'Measurement' }, { name: 'Category' }];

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
    ['product-by-id', productId],
    () =>
      productId &&
      productService
        .productById(productId)
        .then(({ payload }) => payload?.data as IProductListItems)
  );

  useEffect(() => {
    if (productIdByIdData && productId) {
      setProductsData({
        titleEn: productIdByIdData?.title?.en,
        titleAr: productIdByIdData?.title?.ar,
        descriptionEn: productIdByIdData?.description?.en,
        descriptionAr: productIdByIdData?.description?.ar,
        price: productIdByIdData?.price,
        quantityInStock: productIdByIdData?.quantityInStock,
        weight: productIdByIdData?.weight,
        weightUnit: productIdByIdData?.weightUnit,
        currency: {
          label: productIdByIdData?.currency,
          value: null,
        },
        images: productIdByIdData?.images?.map((e) => e),
        video: productIdByIdData?.video || undefined,
        applicationSite: {
          label: productIdByIdData?.applicationSite?.name?.en,
          value: productIdByIdData?.applicationSite?._id,
        },
        brand: { label: productIdByIdData?.brand?.name?.en, value: productIdByIdData?.brand?._id },
        degreeOfPenetration: {
          label: productIdByIdData?.degreeOfPenetration?.name?.en,
          value: productIdByIdData?.degreeOfPenetration?._id,
        },
        ingredients: productIdByIdData?.ingredients?.map((e) => ({
          label: e?.name?.en,
          value: e?._id,
        })),
        manufacturer: {
          label: productIdByIdData?.manufacturer?.name,
          value: productIdByIdData?.manufacturer?._id,
        },
        protocol: {
          label: productIdByIdData?.protocol?.name,
          value: productIdByIdData?.protocol?._id,
        },
        recommendedTypes: productIdByIdData?.ingredients?.map((e) => ({
          label: e?.name?.en,
          value: e?._id,
        })),
        categoryId: productIdByIdData?.category?._id,
        hyperLink: productIdByIdData?.hyperLink,
      });
    }
  }, [productIdByIdData]);

  useEffect(() => {
    productIdMutate();
  }, [productId]);

  const componentsSteps = [
    <ProductForm
      key="ProductFormrInfo"
      nextStep={nextStep}
      productsData={productsData}
      setProductsData={setProductsData}
      setOpenProductSheet={setOpenProductSheet}
    />,
    <MeasureForm
      key="MeasureForm"
      nextStep={nextStep}
      prevStep={prevStep}
      productsData={productsData}
      setProductsData={setProductsData}
      setOpenProductSheet={setOpenProductSheet}
    />,
    <CategoryProduct
      key="CategoryProduct"
      prevStep={prevStep}
      productMutate={productMutate}
      productsData={productsData}
      setProductsData={setProductsData}
      setOpenProductSheet={setOpenProductSheet}
    />,
  ];

  if (productIdIsLoading && !productsData) return <AdminFormSkeleton />;

  return (
    <div className="h-[calc(100vh] overflow-hidden">
      <div className="overflow-x-scroll scrollbar-hide">
        <Stepper active={step} stepperDate={stepperDate} />
      </div>
      <div className="h-[calc(100vh-200px)]">
        {(productsData && !productId) ||
        (!productsData && !productId) ||
        (productsData && productId) ? (
          componentsSteps[step] ?? componentsSteps[0]
        ) : (
          <AdminFormSkeleton />
        )}
      </div>
    </div>
  );
}
