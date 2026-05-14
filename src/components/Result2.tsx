import React, { useState } from 'react';
import { calculatePrice, formatCurrency } from '../data';
import { Calculator, Check, AlertCircle, Phone } from 'lucide-react';

export default function Result2({ detailData, onZalo, onRecalculate }: { detailData: any, onZalo: () => void, onRecalculate: () => void }) {
  const { minPrice, maxPrice } = calculatePrice(detailData);
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="w-full max-w-3xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <span className="inline-block px-4 py-1.5 border border-border-dark text-primary font-bold tracking-[1px] uppercase rounded-full text-[0.7rem] mb-4">
          Bảng Dự Toán Chi Phí
        </span>
        <h2 className="text-[1.75rem] sm:text-[2rem] font-light text-text-main mb-6 leading-[1.3]">
          Kết quả dự toán <br className="block sm:hidden" /> tủ bếp của bạn
        </h2>
      </div>

      <div className="bg-[#1a1a1a] border border-border-dark text-white rounded-[24px] p-8 mb-8 relative overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Calculator size={160} />
        </div>
        <p className="text-text-muted font-bold tracking-[1px] uppercase text-[0.7rem] mb-2 relative z-10">Khoảng giá dự kiến</p>
        <div className="text-4xl md:text-[2.5rem] font-bold text-primary relative z-10 mb-4 tracking-tight">
          {formatCurrency(minPrice)} - {formatCurrency(maxPrice)}
        </div>
        <div className="flex items-start gap-3 mt-6 bg-[#252525] p-4 rounded-xl relative z-10 border border-border-dark">
          <AlertCircle size={20} className="text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-text-muted leading-[1.6]">
            Đây là chi phí sơ bộ tham khảo. Giá thực tế có thể thay đổi sau khi khảo sát hiện trạng công trình, tối ưu thiết kế và các yêu cầu khác nếu có.
          </p>
        </div>
      </div>

      <div className="bg-card-bg rounded-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-border-dark overflow-hidden mb-8">
        <div className="p-6 border-b border-border-dark bg-[#2a2a2a]">
          <h3 className="text-lg font-semibold text-text-main">Tóm tắt cấu hình tủ bếp</h3>
        </div>
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-text-main border-b border-border-dark pb-2">Kích thước</h4>
              <div className="flex justify-between text-sm"><span className="text-text-muted">Tủ trên:</span> <span className="font-medium text-white">{detailData.topLength}m</span></div>
              <div className="flex justify-between text-sm"><span className="text-text-muted">Tủ dưới:</span> <span className="font-medium text-white">{detailData.bottomLength}m</span></div>
              {detailData.highLength > 0 && <div className="flex justify-between text-sm"><span className="text-text-muted">Tủ cao:</span> <span className="font-medium text-white">{detailData.highLength}m</span></div>}
              {detailData.hasIsland && <div className="flex justify-between text-sm"><span className="text-text-muted">Đảo bếp:</span> <span className="font-medium text-white">{detailData.islandLength}m</span></div>}
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-text-main border-b border-border-dark pb-2">Vật liệu</h4>
              <div className="flex justify-between text-sm"><span className="text-text-muted">Khung thùng:</span> <span className="font-medium text-white">{detailData.cabinetMaterial}</span></div>
              <div className="flex justify-between text-sm"><span className="text-text-muted">Bề mặt cánh:</span> <span className="font-medium text-white">{detailData.doorMaterial}</span></div>
              <div className="flex justify-between text-sm"><span className="text-text-muted">Ốp bàn/tường:</span> <span className="font-medium text-white">{detailData.stone}</span></div>
            </div>
          </div>

          {detailData.accessories && (
            <div className="mt-8 pt-6 border-t border-border-dark">
              <h4 className="font-semibold text-text-main mb-4">Phụ kiện tủ bếp</h4>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-input-bg border border-border-dark text-text-main rounded-lg text-sm">
                  <Check size={14} className="text-primary" /> {detailData.accessories}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => setIsSubmitted(true)}
            className="flex-1 flex justify-center items-center gap-2 bg-primary hover:bg-primary-hover text-black px-7 py-3.5 rounded-full font-semibold transition-all hover:-translate-y-0.5 text-sm"
          >
            {isSubmitted && <Check size={18} />}
            {isSubmitted ? 'Đã gửi' : 'Gửi thông tin nhận thiết kế 3D'}
          </button>
          <button onClick={onZalo} className="flex-1 flex justify-center items-center gap-2 bg-transparent border border-border-dark hover:border-primary text-text-main px-7 py-3.5 rounded-full font-semibold transition-all text-sm">
            <Phone size={18} /> Liên hệ tư vấn ngay
          </button>
        </div>
        <button onClick={onRecalculate} className="w-full flex justify-center items-center text-text-muted hover:text-white transition-colors text-sm py-2 underline underline-offset-4">
          Dự toán lại chi phí
        </button>
      </div>
    </div>
  );
}
