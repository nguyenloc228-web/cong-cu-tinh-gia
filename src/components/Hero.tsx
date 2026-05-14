import React from 'react';
import { Calculator, Clock, MessageCircle, ShieldCheck, Zap } from 'lucide-react';

export default function Hero({ onStart }: { onStart: () => void }) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-16 md:py-24 flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-border-dark text-primary rounded-full text-[10px] uppercase font-bold tracking-[1px] mb-8">
        <Zap size={14} /> Công cụ ước tính thông minh
      </div>
      <h1 className="text-4xl md:text-[2.8rem] leading-[1.1] font-light text-text-main mb-6">
        Ước Tính <b className="font-bold text-primary">Chi Phí Tủ Bếp</b><br className="hidden md:block"/> Chỉ Trong 1 Phút
      </h1>
      <p className="text-[0.95rem] text-text-muted max-w-2xl mb-12 leading-[1.6]">
        Công cụ thông minh giúp bạn xác định ngân sách và vật liệu <br className="hidden md:block"/>
        phù hợp với nhu cầu thực tế trước khi bắt đầu thi công.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto">
        <button 
          onClick={onStart}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-black px-7 py-3.5 rounded-full font-semibold transition-all transform hover:-translate-y-0.5 text-sm"
        >
          <Calculator size={18} /> Bắt đầu tính giá
        </button>
        <button 
        onClick={() => window.open('https://zalo.me/0931309039', '_blank')}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-transparent border border-border-dark text-text-main hover:border-primary px-7 py-3.5 rounded-full font-semibold transition-all text-sm"
        >
          <MessageCircle size={18} /> Nhận tư vấn Zalo
        </button>
      </div>

      <div className="w-full max-w-4xl mx-auto pt-12 mt-8 border-t border-border-dark/50 grid grid-cols-1 md:grid-cols-3 gap-y-12">
        <div className="flex flex-col items-center relative md:after:content-[''] md:after:absolute md:after:right-0 md:after:top-1/2 md:after:-translate-y-1/2 md:after:w-px md:after:h-16 md:after:bg-border-dark/70">
          <span className="text-4xl sm:text-5xl font-light text-white mb-3 tracking-tight">1,000+</span>
          <span className="text-[0.65rem] text-text-muted uppercase tracking-[0.25em] font-medium">Dự Án Hoàn Thiện</span>
        </div>
        <div className="flex flex-col items-center relative md:after:content-[''] md:after:absolute md:after:right-0 md:after:top-1/2 md:after:-translate-y-1/2 md:after:w-px md:after:h-16 md:after:bg-border-dark/70">
          <span className="text-4xl sm:text-5xl font-light text-white mb-3 tracking-tight">10 Năm</span>
          <span className="text-[0.65rem] text-text-muted uppercase tracking-[0.25em] font-medium">Tận Tâm Thiết Kế</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-4xl sm:text-5xl font-light text-white mb-3 tracking-tight">100%</span>
          <span className="text-[0.65rem] text-text-muted uppercase tracking-[0.25em] font-medium">Cam Kết Chất Lượng</span>
        </div>
      </div>
    </div>
  );
}
