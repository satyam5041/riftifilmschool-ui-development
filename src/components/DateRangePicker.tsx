/* import React, { useState } from 'react';
import { DateRange, Range } from 'react-date-range';
import { addDays } from 'date-fns';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

const DateRangePicker: React.FC = () => {
  const [showPicker, setShowPicker] = useState(false);
  const [range, setRange] = useState<Range[]>([
    {
      startDate: new Date(),
      endDate: addDays(new Date(), 7),
      key: 'selection',
    },
  ]);

  const handleSelect = (ranges: any) => {
    setRange([ranges.selection]);
    setShowPicker(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setShowPicker(!showPicker)}
        className="text-sm text-gray-600 border rounded px-3 py-1 flex items-center gap-2 hover:bg-gray-50"
      >
        <i className="fa fa-calendar" aria-hidden="true"></i>
        {range[0].startDate?.toLocaleDateString()} - {range[0].endDate?.toLocaleDateString()}
      </button>

      {showPicker && (
        <div className="absolute z-50 mt-2 shadow-lg">
          <DateRange
            editableDateInputs={true}
            onChange={handleSelect}
            moveRangeOnFirstSelection={false}
            ranges={range}
            maxDate={new Date()}
            rangeColors={['#3b82f6']}
          />
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;
 */