'use client';

import { useEffect, useState } from 'react';
import NavBar from '@/components/NavBar';
import MainCards from '@/components/MainCards';
import TimeFilter from '@/components/TimeFilter';
import StatCards from '@/components/StatCards';
import ClientsBubbleChart from '@/components/ClientsBubbleChart';
import SipBusinessChart from '@/components/SipBusinessChart';
import MonthlyMisChart from '@/components/MonthlyMisChart';
import DownloadPdfButton from '@/components/DownloadPdfButton';

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then((res) => res.json())
     . then(setData)
      .catch((error) => console.error('Fetch error:', error));
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <div className="container mx-auto p-4">
        <div className="flex justify-end mb-4">
          <DownloadPdfButton data={data} />
        </div>
        <MainCards aum={data.aum} sip={data.sip} />
        <TimeFilter />
        <StatCards stats={data.stats} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <ClientsBubbleChart clients={data.clients} />
          <SipBusinessChart sipBusiness={data.sipBusiness} />
          <MonthlyMisChart monthlyMis={data.monthlyMis} />
        </div>
      </div>
    </div>
  );
}