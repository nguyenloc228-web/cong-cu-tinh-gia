import React, { useState } from 'react';
import { QUIZ_OPTIONS } from '../data';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IconShapeI, IconShapeL, IconShapeU, IconShapeParallel, IconShapeIsland, IconUnknown } from './KitchenIcons';

const icons: Record<string, React.ElementType> = {
  'shape-i': IconShapeI,
  'shape-l': IconShapeL,
  'shape-u': IconShapeU,
  'shape-parallel': IconShapeParallel,
  'shape-island': IconShapeIsland,
  'unknown': IconUnknown
};

export default function QuizForm({ onSubmit, onBack }: { onSubmit: (quiz: any, lead: any) => void, onBack: () => void }) {
  const [step, setStep] = useState(0);
  const [quizData, setQuizData] = useState<any>({});
  const [leadData, setLeadData] = useState({ name: '', phone: '', area: '', note: '' });
  const [error, setError] = useState('');

  const steps = [
    { title: 'Kiểu bếp bạn muốn làm?', key: 'kitchenType', options: QUIZ_OPTIONS.kitchenTypes },
    { title: 'Chiều dài bếp dự kiến?', key: 'length', options: QUIZ_OPTIONS.lengths },
    { title: 'Phân khúc vật liệu mong muốn?', key: 'material', options: QUIZ_OPTIONS.materials },
    { title: 'Ngân sách dự kiến của bạn?', key: 'budget', options: QUIZ_OPTIONS.budgets },
    { title: 'Thời gian dự kiến thi công?', key: 'time', options: QUIZ_OPTIONS.times },
    { title: 'Thông tin liên hệ', key: 'lead' }
  ];

  const handleSelect = (key: string, value: string) => {
    setQuizData({ ...quizData, [key]: value });
    setTimeout(() => {
      if (step < steps.length - 1) setStep(step + 1);
    }, 300);
  };

  const handleNext = () => {
    if (step === steps.length - 1) {
      if (!leadData.name || !leadData.phone || !leadData.area) {
        setError('Vui lòng điền các thông tin bắt buộc (*)');
        return;
      }
      if (!/^[0-9]{9,11}$/.test(leadData.phone)) {
        setError('Số điện thoại không hợp lệ');
        return;
      }
      setError('');
      onSubmit(quizData, leadData);
    } else {
      setStep(step + 1);
    }
  };

  const currentStep = steps[step];

  return (
    <div className="w-full max-w-2xl mx-auto py-8">
      <div className="mb-8">
        <button onClick={step === 0 ? onBack : () => setStep(step - 1)} className="flex items-center text-text-muted hover:text-primary transition-colors text-sm">
          <ArrowLeft size={16} className="mr-1" /> Quay lại
        </button>
      </div>

      <div className="bg-card-bg rounded-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-border-dark p-6 md:p-10 min-h-[580px] flex flex-col">
        <div className="mb-8">
          <div className="flex justify-between text-xs font-semibold text-text-muted mb-3 uppercase tracking-[1px]">
            <span>Bước {step + 1} / {steps.length}</span>
            <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-[#2a2a2a] h-1">
            <div 
              className="bg-primary h-1 transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]" 
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <h2 className="text-[1.4rem] font-semibold text-text-main mb-8">{currentStep.title}</h2>

        {step < 5 ? (
          <div className={`grid gap-4 ${step === 0 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
            {currentStep.options?.map((opt: any, idx: number) => {
              const isSelected = quizData[currentStep.key] === (opt.id || opt);
              const label = opt.label || opt;
              const Icon = opt.icon ? icons[opt.icon] : null;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(currentStep.key, opt.id || opt)}
                  className={`text-center p-4 rounded-xl border transition-all flex flex-col items-center justify-center min-h-[100px] gap-3 text-[0.85rem]
                    ${isSelected ? 'border-primary bg-[rgba(197,160,89,0.1)]' : 'border-border-dark hover:border-primary hover:bg-[#2a2a2a] bg-input-bg'}`}
                >
                  {Icon && <Icon size={28} className={isSelected ? 'text-primary' : 'text-text-muted'} />}
                  <span className={`font-medium ${isSelected ? 'text-primary' : 'text-text-main'}`}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-[0.75rem] uppercase text-text-muted mb-2 tracking-[1px]">Họ và tên *</label>
              <input 
                type="text" value={leadData.name} onChange={e => setLeadData({...leadData, name: e.target.value})}
                className="w-full p-3 rounded-lg border border-border-dark focus:outline-none focus:border-primary bg-input-bg text-white transition-colors"
                placeholder="Nguyễn Văn A"
              />
            </div>
            <div>
              <label className="block text-[0.75rem] uppercase text-text-muted mb-2 tracking-[1px]">Số điện thoại / Zalo *</label>
              <input 
                type="tel" value={leadData.phone} onChange={e => setLeadData({...leadData, phone: e.target.value})}
                className="w-full p-3 rounded-lg border border-border-dark focus:outline-none focus:border-primary bg-input-bg text-white transition-colors"
                placeholder="0912345678"
              />
            </div>
            <div>
              <label className="block text-[0.75rem] uppercase text-text-muted mb-2 tracking-[1px]">Khu vực thi công *</label>
              <input 
                type="text" value={leadData.area} onChange={e => setLeadData({...leadData, area: e.target.value})}
                className="w-full p-3 rounded-lg border border-border-dark focus:outline-none focus:border-primary bg-input-bg text-white transition-colors"
                placeholder="Quận/Huyện, Tỉnh/Thành phố"
              />
            </div>
            <div>
              <label className="block text-[0.75rem] uppercase text-text-muted mb-2 tracking-[1px]">Ghi chú thêm (không bắt buộc)</label>
              <textarea 
                value={leadData.note} onChange={e => setLeadData({...leadData, note: e.target.value})} rows={3}
                className="w-full p-3 rounded-lg border border-border-dark focus:outline-none focus:border-primary bg-input-bg text-white transition-colors"
                placeholder="Bạn có yêu cầu đặc biệt nào không?"
              />
            </div>
            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
          </div>
        )}

        <div className="mt-auto pt-8 flex justify-end">
          <button
            onClick={handleNext}
            disabled={step < 5 && !quizData[currentStep.key]}
            className="flex items-center gap-2 bg-primary text-black px-7 py-3.5 rounded-full font-semibold hover:bg-primary-hover hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-all text-sm"
          >
            {step === steps.length - 1 ? 'Xem kết quả sơ bộ' : 'Tiếp tục'}
            {step < steps.length - 1 && <ArrowRight size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
