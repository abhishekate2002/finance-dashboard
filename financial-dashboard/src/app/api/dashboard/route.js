import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    aum: { value: 12.19, unit: 'Cr', change: 0.77 },
    sip: { value: 1.39, unit: 'Lakh', change: 0 },
    stats: {
      purchases: { count: 0, value: 0 },
      redemptions: { count: 0, value: 0 },
      transactions: { count: 0, value: 0 },
      sipRejections: { count: 0, value: 0 },
      newSip: { count: 0, value: 0 },
    },
    clients: {
      online: 60,
      new: 541,
      active: 3824,
      inactive: 2,
    },
    sipBusiness: [
      { month: 'Mar', barValue: 1.6, lineValue: 2.4 },
      { month: 'Apr', barValue: 1.6, lineValue: 1.6 },
      { month: 'May', barValue: 1.6, lineValue: 0.8 },
      { month: 'Jun', barValue: 1.6, lineValue: 0 },
    ],
    monthlyMis: [
      { month: 'Mar', line1: 0.6, line2: 1.4, line3: 0.2, line4: -0.2 },
      { month: 'Apr', line1: 0.4, line2: 1.2, line3: 0.4, line4: -0.1 },
      { month: 'May', line1: 0.8, line2: 1.0, line3: 0.6, line4: 0.0 },
      { month: 'Jun', line1: 1.2, line2: 0.8, line3: 0.8, line4: 0.2 },
    ],
  };
  return NextResponse.json(data);
}