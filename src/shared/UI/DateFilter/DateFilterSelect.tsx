import { EDateRanges } from '@constants/enums';
import classNames from 'classnames';
import { subDays, subYears } from 'date-fns';
import { capitalize } from 'lodash';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
    let dateFrom, dateTo;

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
        dateFrom = new Date(1, 1, 1);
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

    // console.log(dateFrom);

    setSearchParams({ dateTo: dateTo.getTime(), dateFrom: dateFrom.getTime() });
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
