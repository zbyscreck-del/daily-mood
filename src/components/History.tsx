import React, { useState, useEffect } from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, format, isSameMonth, isSameDay, 
  addMonths, subMonths 
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getRecords } from '../services/storage';
import { AssessmentRecord, TestId } from '../types';
import DayDetailModal from './DayDetailModal';

const History: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [records, setRecords] = useState<AssessmentRecord[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    // Refresh records whenever the component is mounted
    const data = getRecords();
    setRecords(data);
  }, []);

  // Calendar Logic
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart); // Default starts on Sunday
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  // Helper: Get records for a specific day
  const getRecordsForDay = (day: Date) => {
    const dayStr = format(day, 'yyyy-MM-dd');
    return records.filter(r => r.dateStr === dayStr);
  };

  // Helper: Determine dot color based on records
  const getDayStatusColor = (dayRecords: AssessmentRecord[]): string | null => {
    if (dayRecords.length === 0) return null;
    
    let isBad = false;
    let isGood = false;

    dayRecords.forEach(r => {
      if (r.testId === TestId.DEPRESSION && r.totalScore > 10) isBad = true;
      if (r.testId === TestId.HAPPINESS && r.totalScore < 5) isBad = true;
      if (r.testId === TestId.ANGER && r.totalScore > 5) isBad = true;
      
      if (r.testId === TestId.DEPRESSION && r.totalScore <= 10) isGood = true;
      if (r.testId === TestId.HAPPINESS && r.totalScore >= 10) isGood = true;
    });

    if (isBad) return 'bg-red-400';
    if (isGood) return 'bg-green-400';
    return 'bg-gray-400';
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="relative min-h-[80vh] animate-fade-in pb-20">
      <div className="flex items-center justify-between mb-6 px-2">
        <h2 className="text-2xl font-bold text-brand-900">历史记录</h2>
        <div className="bg-white px-3 py-1 rounded-full text-xs font-medium text-brand-600 shadow-sm border border-brand-100">
          日历视图
        </div>
      </div>

      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4 bg-white p-3 rounded-xl shadow-sm border border-brand-50">
        <button onClick={prevMonth} className="p-2 rounded-full hover:bg-brand-50 text-brand-700">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="text-lg font-bold text-brand-900">
          {currentDate.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })}
        </h3>
        <button onClick={nextMonth} className="p-2 rounded-full hover:bg-brand-50 text-brand-700">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Week Days Header */}
      <div className="grid grid-cols-7 mb-2 text-center">
        {weekDays.map((d) => (
          <div key={d} className="text-sm font-medium text-gray-400 py-2">
            {d}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-y-2 gap-x-1">
        {calendarDays.map((day) => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isToday = isSameDay(day, new Date());
          const dayRecords = getRecordsForDay(day);
          const statusColor = getDayStatusColor(dayRecords);

          return (
            <div 
              key={day.toString()} 
              className="flex flex-col items-center justify-center aspect-square"
            >
              <button
                onClick={() => setSelectedDate(day)}
                className={`
                  relative w-10 h-10 flex items-center justify-center rounded-full text-sm transition-all
                  ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700'}
                  ${isToday ? 'bg-brand-100 text-brand-800 font-bold ring-2 ring-brand-200' : 'hover:bg-white hover:shadow-sm'}
                `}
              >
                {format(day, 'd')}
                {statusColor && (
                  <div className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${statusColor}`}></div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedDate && (
        <DayDetailModal
          dateStr={format(selectedDate, 'yyyy-MM-dd')}
          records={getRecordsForDay(selectedDate)}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </div>
  );
};

export default History;