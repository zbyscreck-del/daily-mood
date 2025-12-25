import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TESTS } from '../constants';
import { ChevronRight, Activity } from 'lucide-react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  return (
    <div className="space-y-6 animate-fade-in pb-24">
      <div className="bg-gradient-to-r from-brand-700 to-brand-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-lg font-medium opacity-90">今天是</h2>
        <p className="text-2xl font-bold mt-1">{today}</p>
        <p className="mt-2 text-sm opacity-80">花几分钟记录当下的感受。</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-brand-900 font-bold text-lg px-1">开始测评</h3>
        <div className="grid gap-4">
          {TESTS.map((test) => (
            <button
              key={test.id}
              onClick={() => navigate(`/assessment/${test.id}`)}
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
    </div>
  );
};

export default Dashboard;