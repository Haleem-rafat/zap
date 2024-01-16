import { useEffect, useState } from 'react';
import { EDateRanges } from '@constants/enums';
import { subDays, subYears } from 'date-fns';
import { useSearchParams } from 'react-router-dom';
import classNames from 'classnames';
import { capitalize } from 'lodash';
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

  const handleDateRangeChange = (range) => {
    const now = new Date();
    let startDate, endDate;

    switch (range) {
      case EDateRanges.LAST_7_DAYS:
        startDate = now;
        endDate = subDays(now, 7);
        break;
      case EDateRanges.LAST_30_DAYS:
        startDate = now;
        endDate = subDays(now, 30);
        break;
      case EDateRanges.LAST_90_DAYS:
        startDate = now;
        endDate = subDays(now, 90);
        break;
      case EDateRanges.LAST_365_DAYS:
        startDate = now;
        endDate = subDays(now, 365);
        break;
      case EDateRanges.LIFETIME:
        startDate = now;
        endDate = new Date(1, 1, 1);
        break;
      case EDateRanges.LAST_YEAR:
        startDate = now;
        endDate = subYears(now, 1);
        break;
      default:
        startDate = now;
        endDate = subDays(now, 7);
        break;
    }

    setSearchParams({ dateTo: endDate.getTime(), dateFrom: startDate.getTime() });
  };

  useEffect(() => {
    handleDateRangeChange(EDateRanges.LAST_7_DAYS);
  }, []);

  return (
    <div>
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
    </div>
  );
}
