import React from 'react';
import { CheckCircle, Info, ArrowRight, MessageSquare } from 'lucide-react';
import { QUIZ_OPTIONS } from '../data';

export default function Result1({ quizData, leadData, onDetail, onZalo }: { quizData: any, leadData: any, onDetail: () => void, onZalo: () => void }) {
  
  const getPotential = () => {
    if (quizData.time === 'Trong tháng này' || ['80–120 triệu', 'Trên 120 triệu'].includes(quizData.budget)) return 'Nóng';
    if (quizData.time === '1–3 tháng tới') return 'Ấm';
    return 'Tham khảo';
  };

  const getSegment = () => {
    if (quizData.material === 'Cao cấp' || ['80–120 triệu', 'Trên 120 triệu'].includes(quizData.budget)) return 'Cao cấp';
    if (quizData.material === 'Tiết kiệm' || quizData.budget === 'Dưới 50 triệu') return 'Tiết kiệm';
    return 'Tiêu chuẩn';
  };

  const kitchenTypeName = QUIZ_OPTIONS.kitchenTypes.find(t => t.id === quizData.kitchenType)?.label || quizData.kitchenType;

  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-input-bg text-primary border border-border-dark rounded-[16px] mb-6">
          <CheckCircle size={32} />
        </div>
        <h2 className="text-[1.75rem] sm:text-[2rem] font-light text-text-main mb-4 leading-[1.3]">
          Đã tiếp nhận <br className="block sm:hidden" /> thông tin!
        </h2>
        <p className="text-text-muted px-2 sm:px-4 text-[0.9rem] leading-[1.7] max-w-lg mx-auto">
          Cảm ơn anh/chị <span className="font-semibold text-primary">{leadData.name}</span> đã quan tâm. <br />
          Dưới đây là đánh giá sơ bộ dựa trên nhu cầu của anh/chị:
        </p>
      </div>

      <div className="bg-card-bg rounded-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-border-dark overflow-hidden mb-8 flex flex-col">
        <div className="bg-[#2a2a2a] border-b border-border-dark p-6 flex items-start gap-4">
          <div className="pt-1 text-primary"><Info size={24}/></div>
          <div>
            <h3 className="text-lg font-semibold text-text-main mb-1">Gợi ý từ chuyên gia</h3>
            <p className="text-text-muted text-[0.85rem] leading-[1.6]">
              Dựa trên chiều dài <strong className="text-white">{quizData.length}</strong> và kiểu <strong className="text-white">{kitchenTypeName}</strong>, mẫu bếp phù hợp với anh/chị thuộc phân khúc <strong className="text-primary">{getSegment()}</strong>. Chuyên viên thiết kế sẽ liên hệ sớm để tư vấn vật liệu, phối màu và gửi bảng báo giá chính xác nhất.
            </p>
          </div>
        </div>
        
        <div className="p-6 grid grid-cols-2 gap-y-6 gap-x-4">
          <div>
            <p className="text-[0.7rem] text-text-muted font-bold uppercase tracking-[1px] mb-2">Kiểu bếp</p>
            <p className="font-medium text-text-main">{kitchenTypeName}</p>
          </div>
          <div>
            <p className="text-[0.7rem] text-text-muted font-bold uppercase tracking-[1px] mb-2">Mức đầu tư</p>
            <p className="font-medium text-text-main">{getSegment()}</p>
          </div>
          <div>
            <p className="text-[0.7rem] text-text-muted font-bold uppercase tracking-[1px] mb-2">Sự ưu tiên</p>
            <p className="font-medium text-text-main">{quizData.material}</p>
          </div>
          <div>
            <p className="text-[0.7rem] text-text-muted font-bold uppercase tracking-[1px] mb-2">Thời gian thi công</p>
            <p className="font-medium text-text-main">{quizData.time}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-auto justify-between">
        <button 
          onClick={onDetail}
          className="flex-1 flex justify-center items-center gap-2 bg-primary text-black px-7 py-3.5 rounded-full font-semibold hover:bg-primary-hover hover:-translate-y-0.5 transition-all text-sm"
        >
          Tính giá chi tiết hơn <ArrowRight size={18}/>
        </button>
        <button 
          onClick={onZalo}
          className="flex-1 flex justify-center items-center gap-2 bg-transparent border border-border-dark text-text-main hover:border-primary px-7 py-3.5 rounded-full font-semibold transition-all text-sm"
        >
          <MessageSquare size={18}/> Tư vấn qua Zalo
        </button>
      </div>
    </div>
  );
}
