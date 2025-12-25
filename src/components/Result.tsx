import React from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { AssessmentRecord } from '../types';
import { CheckCircle, Home, ArrowRight } from 'lucide-react';

const Result: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as { record: AssessmentRecord; testName: string };

  if (!state || !state.record) {
    return <Navigate to="/" replace />;
  }

  const { record, testName } = state;

  return (
    <div className="animate-fade-in flex flex-col items-center pt-8 pb-10">
      <div className="bg-white rounded-full p-4 mb-6 shadow-md">
        <CheckCircle className="w-16 h-16 text-brand-500" />
      </div>

      <h2 className="text-3xl font-bold text-brand-900 mb-2">测评完成</h2>
      <p className="text-gray-500 mb-8">{testName}</p>

      <div className="w-full bg-white rounded-2xl shadow-lg border border-brand-100 overflow-hidden mb-8">
        <div className="bg-brand-600 p-6 text-center text-white">
          <p className="text-sm font-medium opacity-80 uppercase tracking-wider">总分</p>
          <div className="text-6xl font-bold mt-2">{record.totalScore}</div>
        </div>
        <div className="p-8 text-center bg-brand-50">
          <p className="text-sm text-brand-600 font-bold mb-2">结果解读</p>
          <h3 className="text-2xl font-bold text-brand-900">{record.resultLabel}</h3>
        </div>
      </div>

      <p className="text-center text-gray-500 text-sm max-w-xs mb-10 leading-relaxed">
        此结果仅供参考。如果您的情绪持续低落或感到极度不适，请务必寻求专业心理医生的帮助。
      </p>

      <div className="flex flex-col w-full space-y-3">
        <button
          onClick={() => navigate('/')}
          className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold shadow-md hover:bg-brand-700 transition-colors flex items-center justify-center"
        >
          <Home className="w-5 h-5 mr-2" />
          回到主页
        </button>
        <button
          onClick={() => navigate('/history')}
          className="w-full bg-white text-brand-700 border border-brand-200 py-4 rounded-xl font-bold hover:bg-brand-50 transition-colors flex items-center justify-center"
        >
          查看历史记录
          <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default Result;
