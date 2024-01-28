import { EDateRanges } from '@constants/enums';
import classNames from 'classnames';
import { addDays, subDays, subYears } from 'date-fns';
import { capitalize } from 'lodash';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DatePickerWithRange } from '@UI/MainDatePicker/DatePickerWithRange';
import { DateRange } from 'react-day-picker';
import moment from 'moment';
import { formateUtsDateToTimeStamp } from '@app/utils/formate-utc-date-to-time-stamp';
import { Button, MainModal } from '..';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadecn/components/ui/select';

const dateRangesOptions = Object.values(EDateRanges).map((type) => ({
  value: type,
  label: capitalize(type.split('_').join(' ').toLocaleLowerCase()),
}));

export default function DateFilterSelect() {
  const [_, setSearchParams] = useSearchParams();
  const [showDateModel, setShowDateModel] = useState(false);
  const [date, setDate] = useState({
    from: new Date(),
    to: addDays(new Date(), 10),
  });

  const handleDateRangeChange = (range) => {
    const now = new Date();
    let dateFrom, dateTo;

    if (range === EDateRanges.CUSTOM) {
      setShowDateModel(true);
    } else {
      switch (range) {
        case EDateRanges.LAST_7_DAYS:
          dateFrom = subDays(now, 7);
          dateTo = now;
          break;
        case EDateRanges.LAST_30_DAYS:
          dateFrom = subDays(now, 30);
          dateTo = now;
          break;
        case EDateRanges.LAST_90_DAYS:
          dateFrom = subDays(now, 90);
          dateTo = now;
          break;
        case EDateRanges.LAST_365_DAYS:
          dateFrom = subDays(now, 365);
          dateTo = now;
          break;
        case EDateRanges.LIFETIME:
          dateFrom = new Date(0);
          dateTo = now;
          break;
        case EDateRanges.LAST_YEAR:
          dateFrom = subYears(now, 1);
          dateTo = now;
          break;
        default:
          dateFrom = subDays(now, 7);
          dateTo = now;
          break;
      }
      setSearchParams({ dateTo: dateTo?.getTime(), dateFrom: dateFrom?.getTime() });
    }
  };

  useEffect(() => {
    handleDateRangeChange(EDateRanges.LAST_7_DAYS);
  }, []);

  return (
    <>
      <Select
        defaultValue={EDateRanges.LAST_7_DAYS}
        onValueChange={(e) => {
          handleDateRangeChange(e);
        }}>
        <SelectTrigger>
          <SelectValue placeholder="Select date" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {dateRangesOptions?.map((e) => (
              <SelectItem key={e?.value} value={e?.value} className={classNames('capitalize')}>
                {e?.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <MainModal className="relative h-[calc(100vh-100px)] sm:h-[500px]  " open={showDateModel}>
        <div className=" text-center text-black">
          <h1 className="pb-3 text-start text-lg font-medium">Select custom date range</h1>
          <DatePickerWithRange setDate={setDate} date={date} />
          <div className="absolute bottom-0 right-1 !w-full ">
            <Button
              onClick={() => {
                setShowDateModel(false);
                setSearchParams({
                  dateTo: formateUtsDateToTimeStamp(date?.to).toString(),
                  dateFrom: formateUtsDateToTimeStamp(date?.from).toString(),
                });
              }}>
              Select
            </Button>
            <Button
              className="mt-3"
              variant="secondary"
              onClick={() => {
                handleDateRangeChange(EDateRanges.LAST_7_DAYS);
                setShowDateModel(false);
              }}>
              Cancel
            </Button>
          </div>
        </div>
      </MainModal>
    </>
  );
}
