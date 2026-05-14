import React, { useState } from 'react';
import Hero from './components/Hero';
import QuizForm from './components/QuizForm';
import Result1 from './components/Result1';
import DetailForm from './components/DetailForm';
import Result2 from './components/Result2';

export default function App() {
  const [stage, setStage] = useState('hero'); // hero, quiz, result1, detail, result2
  const [quizData, setQuizData] = useState<any>(null);
  const [leadData, setLeadData] = useState<any>(null);
  const [detailData, setDetailData] = useState<any>(null);

  const handleQuizSubmit = (quiz: any, lead: any) => {
    setQuizData(quiz);
    setLeadData(lead);
    setStage('result1');
    console.log('--- LEAD DATA ---', lead);
    console.log('--- QUIZ DATA ---', quiz);
  };

  const handleDetailSubmit = (detail: any) => {
    setDetailData(detail);
    setStage('result2');
    console.log('--- DETAIL DATA ---', detail);
  };

  const handleZalo = () => {
    window.open('https://zalo.me/0931309039', '_blank');
  };

  return (
    <div className="min-h-screen bg-bg-dark font-sans text-text-main flex flex-col">
      <header className="px-6 md:px-10 py-5 border-b border-border-dark flex items-center justify-between sticky top-0 z-50 bg-bg-dark">
        <div className="font-bold text-lg tracking-[2px] text-primary uppercase">
          TỦ BẾP THIÊN
        </div>
        <div className="flex items-center gap-5">
          <span className="text-sm text-text-muted hidden md:inline">Hotline: 0931309039</span>
          <button 
          onClick={handleZalo}
          className="text-xs font-semibold text-text-main border border-border-dark px-4 py-2 rounded-full hover:border-primary bg-transparent transition-colors">
            Zalo Tư Vấn
          </button>
        </div>
      </header>

      <main className="px-4 flex-1">
        {stage === 'hero' && <Hero onStart={() => setStage('quiz')} />}
        {stage === 'quiz' && <QuizForm onSubmit={handleQuizSubmit} onBack={() => setStage('hero')} />}
        {stage === 'result1' && <Result1 quizData={quizData} leadData={leadData} onDetail={() => setStage('detail')} onZalo={handleZalo} />}
        {stage === 'detail' && <DetailForm initialData={detailData} onSubmit={handleDetailSubmit} onBack={() => setStage('result1')} />}
        {stage === 'result2' && <Result2 detailData={detailData} onZalo={handleZalo} onRecalculate={() => setStage('detail')} />}
      </main>
    </div>
  );
}
