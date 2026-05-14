import React, { useState } from 'react';
import { PRICES } from '../data';
import { ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';

export default function DetailForm({ onSubmit, onBack, initialData }: { onSubmit: (data: any) => void, onBack: () => void, initialData?: any }) {
  const [data, setData] = useState(initialData || {
    bottomLength: 3, topLength: 3, highLength: 0, hasIsland: false, islandLength: 0,
    cabinetMaterial: 'MDF chống ẩm', doorMaterial: 'Melamine', stone: 'Đá thạch anh', accessories: 'Phụ kiện tầm trung'
  });

  return (
    <div className="w-full max-w-3xl mx-auto py-8">
      <div className="mb-6 flex justify-between items-center">
        <button onClick={onBack} className="flex items-center text-text-muted hover:text-primary transition-colors text-sm">
          <ArrowLeft size={16} className="mr-1" /> Quay lại
        </button>
        <div className="text-[0.7rem] font-bold tracking-[1px] uppercase text-primary border border-border-dark px-3 py-1 rounded-full">Tính toán chuyên sâu</div>
      </div>

      <div className="bg-card-bg rounded-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-border-dark p-6 md:p-10 flex flex-col">
        <h2 className="text-xl font-semibold text-text-main mb-8 border-b border-border-dark pb-4">Thông số kích thước (mét dài)</h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div>
            <label className="block text-[0.75rem] uppercase tracking-[1px] text-text-muted mb-2">Tủ bếp dưới</label>
            <input type="number" min="0" step="0.1" value={data.bottomLength} onChange={e => setData({...data, bottomLength: Number(e.target.value)})}
              className="w-full px-4 py-2.5 rounded-lg border border-border-dark focus:border-primary bg-input-bg text-white outline-none transition-colors" />
          </div>
          <div>
            <label className="block text-[0.75rem] uppercase tracking-[1px] text-text-muted mb-2">Tủ bếp trên</label>
            <input type="number" min="0" step="0.1" value={data.topLength} onChange={e => setData({...data, topLength: Number(e.target.value)})}
              className="w-full px-4 py-2.5 rounded-lg border border-border-dark focus:border-primary bg-input-bg text-white outline-none transition-colors" />
          </div>
          <div>
            <label className="block text-[0.75rem] uppercase tracking-[1px] text-text-muted mb-2 flex items-center gap-2">Tủ cao/Tủ kho <HelpCircle size={14} className="text-text-muted"/></label>
            <input type="number" min="0" step="0.1" value={data.highLength} onChange={e => setData({...data, highLength: Number(e.target.value)})}
              className="w-full px-4 py-2.5 rounded-lg border border-border-dark focus:border-primary bg-input-bg text-white outline-none transition-colors" />
          </div>
          <div className="flex flex-col justify-end">
             <label className="flex items-center gap-3 p-3 bg-input-bg border border-border-dark rounded-lg cursor-pointer hover:border-primary transition-colors">
              <input type="checkbox" checked={data.hasIsland} onChange={e => setData({...data, hasIsland: e.target.checked, islandLength: e.target.checked ? 1.5 : 0})}
                className="w-5 h-5 accent-primary cursor-pointer" />
              <span className="font-medium text-text-main text-[0.85rem]">Có làm bàn đảo bếp</span>
            </label>
            {data.hasIsland && (
              <div className="mt-3">
                <label className="block text-[0.7rem] uppercase tracking-[1px] text-text-muted mb-1">Chiều dài bàn đảo</label>
                <input type="number" min="0" step="0.1" value={data.islandLength} onChange={e => setData({...data, islandLength: Number(e.target.value)})}
                  className="w-full px-4 py-2 rounded-lg border border-border-dark focus:border-primary bg-input-bg text-white outline-none transition-colors" />
              </div>
            )}
          </div>
        </div>

        <h2 className="text-xl font-semibold text-text-main mb-8 border-b border-border-dark pb-4">Vật liệu thi công</h2>
        
        <div className="grid md:grid-cols-2 gap-y-6 gap-x-8 mb-10">
          <div>
            <label className="block text-[0.75rem] uppercase tracking-[1px] text-text-muted mb-3">Vật liệu thùng tủ</label>
            <div className="flex flex-col gap-3">
              {Object.keys(PRICES.cabinet).map(opt => (
                <label key={opt} className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" value={opt} checked={data.cabinetMaterial === opt} onChange={e => setData({...data, cabinetMaterial: e.target.value})}
                    className="w-4 h-4 accent-primary cursor-pointer" />
                  <span className="text-[0.85rem] text-text-main">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[0.75rem] uppercase tracking-[1px] text-text-muted mb-3">Vật liệu bề mặt cánh</label>
            <div className="flex flex-col gap-3">
              {Object.keys(PRICES.doorMultiplier).map(opt => (
                <label key={opt} className="flex items-center gap-3 cursor-pointer">
                  <input type="radio" value={opt} checked={data.doorMaterial === opt} onChange={e => setData({...data, doorMaterial: e.target.value})}
                    className="w-4 h-4 accent-primary cursor-pointer" />
                  <span className="text-[0.85rem] text-text-main">{opt}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[0.75rem] uppercase tracking-[1px] text-text-muted mb-3">Vật liệu ốp bàn/tường bếp</label>
            <select value={data.stone} onChange={e => setData({...data, stone: e.target.value})}
              className="w-full px-4 py-2.5 rounded-lg border border-border-dark focus:border-primary bg-input-bg text-white outline-none appearance-none transition-colors">
              {Object.keys(PRICES.stone).map(opt => <option key={opt} value={opt} className="bg-input-bg text-white">{opt}</option>)}
            </select>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-text-main mb-8 border-b border-border-dark pb-4">Phụ kiện tủ bếp</h2>
        <div className="grid sm:grid-cols-2 gap-3 mb-10">
          {Object.keys(PRICES.accessories).map(acc => (
            <label key={acc} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors text-[0.85rem]
              ${data.accessories === acc ? 'border-primary bg-[rgba(197,160,89,0.1)]' : 'border-border-dark bg-input-bg hover:border-primary'}`}>
              <input type="radio" value={acc} checked={data.accessories === acc} onChange={e => setData({...data, accessories: e.target.value})}
                className="w-5 h-5 accent-primary cursor-pointer" />
              <span className={data.accessories === acc ? 'font-semibold text-primary' : 'text-text-main'}>{acc}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-end pt-6 border-t border-border-dark mt-auto">
          <button 
            onClick={() => onSubmit(data)}
            className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-black px-7 py-3.5 rounded-full font-semibold transition-all hover:-translate-y-0.5 text-sm"
          >
            Tính toán chi phí <ArrowRight size={18}/>
          </button>
        </div>
      </div>
    </div>
  );
}
