import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { TESTS, LIKERT_SCALE } from '../constants';
import { saveRecord } from '../services/storage';
import { AssessmentRecord } from '../types';
import { ChevronLeft, Calendar } from 'lucide-react';

const Assessment: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const test = TESTS.find((t) => t.id === id);

  const [scores, setScores] = useState<number[]>([]);
  
  // Initial date priority: URL param -> Today
  const [date, setDate] = useState<string>(() => {
    return searchParams.get('date') || new Date().toLocaleDateString('en-CA'); // en-CA gives YYYY-MM-DD
  });

  useEffect(() => {
    if (test) {
      // Initialize scores with -1 (unanswered)
      setScores(new Array(test.questions.length).fill(-1));
    }
  }, [test]);

  if (!test) return <div>Test not found</div>;

  const handleScoreChange = (index: number, value: number) => {
    const newScores = [...scores];
    newScores[index] = value;
    setScores(newScores);
  };

  const isComplete = scores.every((s) => s !== -1);
  const totalScore = scores.reduce((acc, curr) => (curr !== -1 ? acc + curr : acc), 0);

  const handleSubmit = () => {
    if (!isComplete) return;

    // Determine result label
    const resultConfig = test.scoring.find(
      (range) => totalScore >= range.min && totalScore <= range.max
    );
    const resultLabel = resultConfig ? resultConfig.label : '未知结果';

    const record: AssessmentRecord = {
      id: Date.now().toString(),
      testId: test.id,
      timestamp: new Date(date).getTime(),
      dateStr: date,
      scores,
      totalScore,
      resultLabel,
    };

    saveRecord(record);
    
    // Pass state to result page
    navigate('/result', { state: { record, testName: test.name } });
  };

  return (
    <div className="animate-fade-in pb-10">
      <div className="mb-6 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-brand-700 font-medium hover:text-brand-900"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          返回
        </button>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-brand-100 mb-6">
        <h2 className="text-2xl font-bold text-brand-900 mb-2">{test.name}</h2>
        <p className="text-gray-600 text-sm mb-4">{test.description}</p>
        
        {/* Date Picker */}
        <div className="flex items-center bg-brand-50 rounded-lg p-3">
          <Calendar className="w-5 h-5 text-brand-600 mr-3" />
          <div className="flex-1">
            <label className="block text-xs text-brand-700 font-bold mb-1">选择日期</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent text-brand-900 font-medium w-full focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {test.questions.map((q, qIndex) => (
          <div key={q.id} className="bg-white rounded-xl p-5 shadow-sm border border-brand-100">
            <h3 className="font-medium text-gray-800 mb-4 text-lg">
              {qIndex + 1}. {q.text}
            </h3>
            <div className="flex justify-between items-center gap-1">
              {LIKERT_SCALE.map((scale) => {
                const isSelected = scores[qIndex] === scale.value;
                return (
                  <button
                    key={scale.value}
                    onClick={() => handleScoreChange(qIndex, scale.value)}
                    className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-200 ${
                      isSelected
                        ? 'bg-brand-600 text-white shadow-md transform scale-105'
                        : 'bg-gray-50 text-gray-500 hover:bg-brand-50 hover:text-brand-600'
                    }`}
                  >
                    <span className="text-xl font-bold mb-1">{scale.value}</span>
                    <span className="text-[10px] whitespace-nowrap">{scale.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 sticky bottom-24">
        <button
          onClick={handleSubmit}
          disabled={!isComplete}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform ${
            isComplete
              ? 'bg-brand-600 text-white hover:bg-brand-700 hover:shadow-xl active:scale-[0.98]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          查看结果
        </button>
      </div>
    </div>
  );
};

export default Assessment;
