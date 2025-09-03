'use client';

import { PDFDownloadLink } from '@react-pdf/renderer';
import DashboardPdf from './DashboardPdf';

export default function DownloadPdfButton({ data }) {
  return (
    <PDFDownloadLink document={<DashboardPdf data={data} />} fileName="dashboard.pdf">
      {({ loading }) => (
        <button className="bg-red-600 text-white p-2 rounded">
          {loading ? 'Generating PDF...' : 'Download PDF'}
        </button>
      )}
    </PDFDownloadLink>
  );
}