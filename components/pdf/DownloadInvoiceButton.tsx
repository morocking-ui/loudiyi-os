"use client";

import { PDFDownloadLink } from '@react-pdf/renderer';
import { InvoicePDF } from './InvoicePDF';
import { Download } from 'lucide-react';

interface DownloadInvoiceButtonProps {
  project: any;
  items: any[];
  invoiceNumber: string;
  date: string;
}

export function DownloadInvoiceButton({ project, items, invoiceNumber, date }: DownloadInvoiceButtonProps) {
  return (
    <PDFDownloadLink
      document={
        <InvoicePDF
          project={project}
          items={items}
          invoiceNumber={invoiceNumber}
          date={date}
        />
      }
      fileName={`Situation_${invoiceNumber}_${project.name.replace(/\s/g, '_')}.pdf`}
    >
      {({ loading }) => (
        <button
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          disabled={loading}
        >
          <Download className="w-4 h-4" />
          {loading ? 'Génération...' : 'Télécharger PDF'}
        </button>
      )}
    </PDFDownloadLink>
  );
}