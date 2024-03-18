import { Button, MainModal, MinaSelect } from '@UI/index';
import { EAPI } from '@constants/endpoints';
import { yupResolver } from '@hookform/resolvers/yup';
import productService from '@services/product.service';
import { IProductStoredData } from '@servicesTypes/product.type';
import { Dispatch, SetStateAction, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import useSWR from 'swr';
import AddOptionsForm from './AddOptionsForm';
import { Input } from '@/shadecn/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shadecn/components/ui/form';

interface IMeasureFormProps {
  nextStep: () => void;
  prevStep: () => void;
  productsData: IProductStoredData;
  setProductsData: Dispatch<SetStateAction<IProductStoredData>>;
  setOpenProductSheet: Dispatch<SetStateAction<boolean>>;
}

export default function MeasureForm({
  nextStep,
  prevStep,
  productsData,
  setProductsData,
  setOpenProductSheet,
}: IMeasureFormProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language as 'en' | 'ar';

  const [openAddModel, setOpenAddModel] = useState(false);
  const [openAddModelKey, setOpenAddModelKey] = useState({
    label: '',
    endPoint: '',
    mutate: null,
  });

  const {
    data: brandDataList,
    isLoading: brandIsloading,
    mutate: brandMutate,
  } = useSWR(['brand-list'], () => productService.brandList().then((data) => data?.payload.data));
  const {
    data: degreeOfPentrationDataList,
    isLoading: degreeOfPentrationIsloading,
    mutate: degreeOfPentrationMutate,
  } = useSWR(['degree-of-pentration-list'], () =>
    productService.degreeOfPentrationList().then((data) => data?.payload.data)
  );
  const {
    data: ingredientDataList,
    isLoading: ingredientIsloading,
    mutate: ingredientDataMutate,
  } = useSWR(['ingredient-list'], () =>
    productService.ingredientList().then((data) => data?.payload.data)
  );
  const {
    data: applicationSiteDataList,
    isLoading: applicationSiteListIsloading,
    mutate: applicationSiteListMutate,
  } = useSWR(['application-site-list'], () =>
    productService.applicationSiteList().then((data) => data?.payload.data)
  );
  const {
    data: protocolsDataList,
    isLoading: protocolsListIsloading,
    mutate: protocolsListMutate,
  } = useSWR(['protocols-list'], () =>
    productService.protocolsList().then((data) => data?.payload.data)
  );

  const {
    data: manufacturersDataList,
    isLoading: manufacturersListIsloading,
    mutate: manufacturersListMutate,
  } = useSWR(['manufacturers-list'], () =>
    productService.manufacturersList().then((data) => data?.payload.data)
  );
  const {
    data: recommendationTypesDataList,
    isLoading: recommendationTypesListIsloading,
    mutate: recommendationTypesListMutate,
  } = useSWR(['recommendation-Type-list'], () =>
    productService.recommendationTypesList().then((data) => data?.payload.data)
  );

  const brandOptions =
    brandDataList &&
    brandDataList?.map((brand) => ({
      label: brand?.name?.[lang],
      value: brand?._id,
    }));

  const degreeOptions =
    degreeOfPentrationDataList &&
    degreeOfPentrationDataList?.map((degree) => ({
      label: degree?.name?.[lang],
      value: degree?._id,
    }));

  const ingredientOptions =
    ingredientDataList &&
    ingredientDataList?.map((ingredient) => ({
      label: ingredient?.name?.[lang],
      value: ingredient?._id,
    }));

  const applicationSiteOptions =
    applicationSiteDataList &&
    applicationSiteDataList?.map((app) => ({
      label: app?.name?.[lang],
      value: app?._id,
    }));

  const protocolsDataListOptions =
    protocolsDataList &&
    protocolsDataList?.map((app) => ({
      label: app?.name,
      value: app?._id,
    }));

  const manufacturersDataListOptions =
    manufacturersDataList &&
    manufacturersDataList?.map((app) => ({
      label: app?.name,
      value: app?._id,
    }));

  const recommendationTypesDataListOptions =
    recommendationTypesDataList &&
    recommendationTypesDataList?.map((app) => ({
      label: app?.name,
      value: app?._id,
    }));

  const fromField = [
    {
      key: 'brand',
      label: 'Select brand',
      type: 'select',
      endPoint: EAPI.BRAND,
      options: brandOptions,
      isLoading: brandIsloading,
      mutate: brandMutate,
    },
    {
      key: 'degreeOfPenetration',
      label: 'Select degree of pentration',
      type: 'select',
      endPoint: EAPI.DEGREE_OF_PENTRATION,
      mutate: degreeOfPentrationMutate,
      options: degreeOptions,
      isLoading: degreeOfPentrationIsloading,
    },
    {
      key: 'ingredients',
      label: 'Select ingredients',
      type: 'select',
      endPoint: EAPI.INGREDIENT,
      mutate: ingredientDataMutate,
      isMulti: true,
      options: ingredientOptions,
      isLoading: ingredientIsloading,
    },
    {
      key: 'applicationSite',
      label: 'Select application site',
      type: 'select',
      endPoint: EAPI.APPLICATION_SITE,
      mutate: applicationSiteListMutate,
      options: applicationSiteOptions,
      isLoading: applicationSiteListIsloading,
    },
    {
      key: 'protocol',
      label: 'Select protocol',
      type: 'select',
      endPoint: EAPI.PROTOCOLS,
      mutate: protocolsListMutate,
      options: protocolsDataListOptions,
      isLoading: protocolsListIsloading,
    },
    {
      key: 'manufacturer',
      label: 'Select manufacturer',
      type: 'select',
      endPoint: EAPI.MANUFACTURERS,
      mutate: manufacturersListMutate,
      options: manufacturersDataListOptions,
      isLoading: manufacturersListIsloading,
    },
    {
      key: 'recommendedTypes',
      label: 'Select recommended types',
      type: 'select',
      isMulti: true,
      endPoint: EAPI.RECOMMENDATIONTYPES,
      mutate: recommendationTypesListMutate,
      options: recommendationTypesDataListOptions,
      isLoading: recommendationTypesListIsloading,
    },
    ...productService.measureFormFields,
  ];

  const handelOnSubmit = (values) => {
    setProductsData(() => ({ ...productsData, ...values }));
    nextStep();
  };

  const form = useForm({
    resolver: yupResolver(productService.addMeasureProductSchemas),
    defaultValues: {
      quantityInStock: productsData?.quantityInStock || undefined,
      weight: productsData?.weight || undefined,
      weightUnit: productsData?.weightUnit || undefined,
      brand: productsData?.brand || undefined,
      applicationSite: productsData?.applicationSite || undefined,
      degreeOfPenetration: productsData?.degreeOfPenetration || undefined,
      ingredients:
        productsData?.ingredients?.map((e) => ({ label: e?.label, value: e?.value })) || undefined,
      protocol: productsData?.protocol?.label
        ? {
            label: productsData?.protocol?.label,
            value: productsData?.protocol?.value,
          }
        : undefined,
      manufacturer: productsData?.manufacturer?.label
        ? {
            label: productsData?.manufacturer?.label,
            value: productsData?.manufacturer?.value,
          }
        : undefined,
      recommendedTypes:
        productsData?.recommendedTypes?.map((e) => ({ label: e?.label, value: e?.value })) ||
        undefined,
    },
  });

  return (
    <div className="h-[calc(100vh-140px)] overflow-y-scroll px-1 pb-28 pt-5">
      <Form {...form}>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(handelOnSubmit)}>
          {fromField.map(
            ({
              key,
              label,
              type,
              placeholder,
              min,
              options,
              isLoading,
              isMulti,
              endPoint,
              mutate,
            }: any) => (
              <FormField
                key={key}
                control={form.control}
                name={key as any}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{label}</FormLabel>
                    <FormControl>
                      {type === 'select' ? (
                        <div>
                          <MinaSelect
                            field={field}
                            placeholder={placeholder}
                            options={options}
                            isLoading={isLoading}
                            isMulti={isMulti}
                          />
                          <div className="flex justify-start">
                            <Button
                              onClick={() => {
                                setOpenAddModel(true);
                                setOpenAddModelKey({ label, endPoint, mutate });
                              }}
                              className="w-fit"
                              variant="tertiary"
                              type="button">
                              + Add new
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Input type={type} min={min} placeholder={placeholder} {...field} />
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )
          )}

          <div className="absolute bottom-0 left-0 flex w-full justify-between border-t bg-white px-6 py-4">
            <div>
              <Button
                variant="tertiary"
                type="button"
                className="h-[48px]"
                onClick={() => {
                  setOpenProductSheet(false);
                  setProductsData(null);
                }}>
                Cancel
              </Button>
            </div>
            <div className="flex gap-5 ">
              <Button
                variant="secondary"
                className="h-[48px] w-fit"
                onClick={() => {
                  prevStep();
                  setProductsData(productsData);
                }}>
                Back to Info
              </Button>
              <Button type="submit" className="h-[48px] !w-44 ">
                Next
              </Button>
            </div>
          </div>
        </form>
      </Form>

      <MainModal open={openAddModel} onOpenChange={() => setOpenAddModel(false)}>
        <AddOptionsForm modelKeyName={openAddModelKey} setOpenAddModel={setOpenAddModel} />
      </MainModal>
    </div>
  );
}
