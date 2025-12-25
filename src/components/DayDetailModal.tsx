import React from 'react';
import { AssessmentRecord } from '../types';
import { TESTS } from '../constants';
import { X } from 'lucide-react';

interface DayDetailModalProps {
  dateStr: string;
  records: AssessmentRecord[];
  onClose: () => void;
}

const DayDetailModal: React.FC<DayDetailModalProps> = ({ dateStr, records, onClose }) => {
  // Helper to get max score for a test to calculate progress percentage
  const getMaxScore = (testId: string) => {
    const test = TESTS.find(t => t.id === testId);
    return test ? test.questions.length * 4 : 20;
  };

  const getTestName = (testId: string) => {
    const test = TESTS.find(t => t.id === testId);
    return test ? test.name : testId;
  };
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="bg-brand-50 p-4 flex justify-between items-center border-b border-brand-100">
          <h3 className="text-lg font-bold text-brand-900">{dateStr}</h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-brand-200 text-brand-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {records.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>这一天没有记录。</p>
            </div>
          ) : (
            <div className="space-y-6">
              {records.map((record) => {
                const maxScore = getMaxScore(record.testId);
                const percentage = Math.min(100, Math.max(0, (record.totalScore / maxScore) * 100));
                
                return (
                  <div key={record.id} className="space-y-1">
                    <div className="flex justify-between items-end mb-1">
                      <span className="font-bold text-gray-800 text-sm">{getTestName(record.testId)}</span>
                      <span className="text-xs font-medium text-brand-600">
                         {record.totalScore}/{maxScore} <span className="text-gray-400 font-normal">({record.resultLabel})</span>
                      </span>
                    </div>
                    
                    {/* Progress Bar Container */}
                    <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-brand-500 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DayDetailModal;