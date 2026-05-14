export const QUIZ_OPTIONS = {
  kitchenTypes: [
    { id: 'i', label: 'Bếp chữ I', icon: 'shape-i' },
    { id: 'l', label: 'Bếp chữ L', icon: 'shape-l' },
    { id: 'u', label: 'Bếp chữ U', icon: 'shape-u' },
    { id: 'parallel', label: 'Bếp song song', icon: 'shape-parallel' },
    { id: 'unknown', label: 'Chưa rõ, tư vấn sau', icon: 'unknown' },
  ],
  lengths: ['3–5m', '5–7m', 'Trên 7m', 'Chưa đo chính xác'],
  materials: ['Tiết kiệm', 'Tiêu chuẩn', 'Cao cấp', 'Chưa biết, cần tư vấn'],
  budgets: ['50–80 triệu', '80–120 triệu', 'Trên 120 triệu', 'Chưa xác định'],
  times: ['Trong tháng này', '1–3 tháng tới', '3–6 tháng tới', 'Đang tham khảo'],
};

export const PRICES = {
  cabinet: {
    'MDF chống ẩm': {
      bottom: 5000000, // Tủ bếp dưới: 5tr/m dài
      top: 4000000,    // Tủ bếp trên: 4tr/m dài
      high: 6000000,
    },
    'Plywood': {
      bottom: 8500000, // Tủ bếp dưới: 6tr5/m dài
      top: 7000000,    // Tủ bếp trên: 5tr/m dài
      high: 9000000,
    },
    'Nhựa': {
      bottom: 6825000, // Tủ bếp dưới: 6.825tr/m dài
      top: 5775000,    // Tủ bếp trên: 5.775tr/m dài
      high: 8000000,
    },
  },
  doorMultiplier: {
    'Melamine': 1.0,
    'Laminate': 1.15,
    'Acrylic': 1.25,
    'Sơn 2K': 1.3,
    'Micro Shaker': 1.2,
  },
  stone: {
    'Đá thạch anh': 5250000,
    'Đá sứ trắng vân mây': 4950000,
    'Đá Granite': 4000000,
    'Đá Marble': 3900000,
    'Chưa chọn': 0,
  },
  accessories: {
    'Phụ kiện tầm trung': 20000000,
    'Phụ kiện cao cấp': 40000000,
  }
};

export const calculatePrice = (detailData: any) => {
  const cabPrices = PRICES.cabinet[detailData.cabinetMaterial as keyof typeof PRICES.cabinet] || PRICES.cabinet['MDF chống ẩm'];
  const doorMult = PRICES.doorMultiplier[detailData.doorMaterial as keyof typeof PRICES.doorMultiplier] || 1;
  const stonePrice = PRICES.stone[detailData.stone as keyof typeof PRICES.stone] || 0;
  
  let basePrice = 0;
  basePrice += (detailData.bottomLength * cabPrices.bottom) * doorMult;
  basePrice += (detailData.topLength * cabPrices.top) * doorMult;
  basePrice += (detailData.highLength * cabPrices.high) * doorMult;

  if (detailData.hasIsland) {
    basePrice += (detailData.islandLength * cabPrices.bottom * 1.2) * doorMult;
  }

  basePrice += (detailData.bottomLength + (detailData.hasIsland ? detailData.islandLength : 0)) * stonePrice;

  if (detailData.accessories && typeof detailData.accessories === 'string') {
    basePrice += PRICES.accessories[detailData.accessories as keyof typeof PRICES.accessories] || 0;
  }

  const minPrice = Math.round(basePrice * 0.9);
  const maxPrice = Math.round(basePrice * 1.15);

  return { basePrice, minPrice, maxPrice };
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
};
