import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TESTS } from '../constants';
import { ChevronRight, Activity, ChevronLeft } from 'lucide-react';

const TestSelection: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dateParam = searchParams.get('date');

  const handleSelect = (testId: string) => {
    // Preserve the date param if it exists
    const url = `/assessment/${testId}${dateParam ? `?date=${dateParam}` : ''}`;
    navigate(url);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-24">
      <div className="flex items-center space-x-2 mb-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-brand-700 rounded-full hover:bg-brand-50"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-bold text-brand-900">选择测评</h2>
      </div>
      
      {dateParam && (
        <div className="bg-brand-50 p-3 rounded-lg text-brand-700 text-sm font-medium mb-4">
          正在补录日期: {dateParam}
        </div>
      )}

      <div className="grid gap-4">
        {TESTS.map((test) => (
          <button
            key={test.id}
            onClick={() => handleSelect(test.id)}
            className="group bg-white p-5 rounded-xl shadow-sm border border-brand-100 hover:border-brand-300 hover:shadow-md transition-all flex items-center text-left"
          >
            <div className="bg-brand-50 p-3 rounded-full mr-4 group-hover:bg-brand-100 transition-colors">
              <Activity className="w-6 h-6 text-brand-700" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 text-lg">{test.name}</h4>
              <p className="text-gray-500 text-sm mt-1 line-clamp-1">{test.description}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-brand-600" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default TestSelection;
