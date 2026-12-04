import React, { useState } from 'react';
import {
  DollarSign,
  CreditCard,
  FileCheck,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Printer,
  Sparkles,
  Download,
  ShieldCheck,
} from 'lucide-react';
import { FinanceInvoice } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface FinancePortalProps {
  onBackToSite: () => void;
}

export const FinancePortal: React.FC<FinancePortalProps> = ({ onBackToSite }) => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'receipts' | 'reports'>('invoices');
  const [invoices, setInvoices] = useState<FinanceInvoice[]>(FirebaseService.getInvoices());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<FinanceInvoice | null>(null);
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handlePay = (invoiceId: string, amount: number) => {
    if (amount <= 0) return;
    const updated = FirebaseService.payInvoice(invoiceId, amount);
    if (updated) {
      setInvoices(FirebaseService.getInvoices());
      setSelectedInvoice(updated);
      triggerToast(`Payment of $${amount} recorded! Official receipt issued.`);
    }
  };

  const totalBilled = invoices.reduce((sum, i) => sum + i.amountDue, 0);
  const totalCollected = invoices.reduce((sum, i) => sum + i.amountPaid, 0);
  const totalOutstanding = totalBilled - totalCollected;

  const filteredInvoices = invoices.filter(
    (i) =>
      i.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.feeType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Top Header */}
      <div className="bg-[#0A2540] text-white py-6 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Return to Public Site"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
                Bursary &amp; Student Accounts
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Finance &amp; Tuition Clearance Portal
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full border border-teal-500/30 font-semibold">
              Bursar: Mr. Marcus Sterling, FCA
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'invoices', label: `Fee Invoices (${invoices.length})` },
            { id: 'receipts', label: 'Receipt & Clearance Verification' },
            { id: 'reports', label: 'Bursary Revenue Summary' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-4 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? 'border-[#00A8B5] text-[#00A8B5]'
                  : 'border-transparent text-[#667085] hover:text-[#0A2540]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {toastMessage && (
        <div className="max-w-xl mx-auto mt-4 px-4">
          <div className="bg-[#00A8B5] text-white p-3 rounded-xl text-xs font-bold shadow-md text-center">
            {toastMessage}
          </div>
        </div>
      )}

      {/* Metric Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Billed Fees</span>
            <div className="text-2xl font-black text-[#0A2540] mt-1">${totalBilled.toLocaleString()}</div>
            <div className="text-[11px] text-slate-400 mt-1">Tuition, lab consumables, and council levies</div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Revenue Collected</span>
            <div className="text-2xl font-black text-emerald-700 mt-1">${totalCollected.toLocaleString()}</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-1">
              {((totalCollected / (totalBilled || 1)) * 100).toFixed(1)}% Recovery Rate
            </div>
          </div>
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Outstanding Ledger</span>
            <div className="text-2xl font-black text-amber-700 mt-1">${totalOutstanding.toLocaleString()}</div>
            <div className="text-[11px] text-slate-400 mt-1">Due before end-of-semester examination clearance</div>
          </div>
        </div>
      </div>

      {/* TAB 1: INVOICES */}
      {activeTab === 'invoices' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF0]">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search student, matric no, or fee type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Student &amp; Matric No</th>
                    <th className="py-3 px-4">Fee Category</th>
                    <th className="py-3 px-4">Amount Due</th>
                    <th className="py-3 px-4">Amount Paid</th>
                    <th className="py-3 px-4">Balance</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {filteredInvoices.map((inv) => {
                    const balance = inv.amountDue - inv.amountPaid;
                    return (
                      <tr key={inv.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                          <div>{inv.studentName}</div>
                          <div className="text-[11px] text-slate-500 font-mono">{inv.studentId}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-semibold text-slate-700">{inv.feeType}</span>
                          <div className="text-[11px] text-slate-500">{inv.session} • {inv.semester}</div>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold">${inv.amountDue.toLocaleString()}</td>
                        <td className="py-3.5 px-4 font-mono text-emerald-700">${inv.amountPaid.toLocaleString()}</td>
                        <td className="py-3.5 px-4 font-mono font-bold text-amber-700">${balance.toLocaleString()}</td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              inv.status === 'Paid'
                                ? 'bg-emerald-50 text-emerald-700'
                                : inv.status === 'Partial'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                          <button
                            onClick={() => {
                              setSelectedInvoice(inv);
                              setActiveTab('receipts');
                            }}
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                          >
                            Receipt
                          </button>
                          {balance > 0 && (
                            <button
                              onClick={() => {
                                handlePay(inv.id, balance);
                              }}
                              className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                            >
                              Record Payment
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: RECEIPT & CLEARANCE */}
      {activeTab === 'receipts' && (
        <div className="max-w-2xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-8 rounded-2xl border-2 border-slate-300 shadow-md">
            <div className="border-b-2 border-[#0A2540] pb-4 mb-6 text-center">
              <h2 className="text-lg sm:text-xl font-black text-[#0A2540]">FORTUNE COLLEGE OF NURSING</h2>
              <div className="text-xs text-[#00A8B5] font-bold">OFFICIAL BURSARY RECEIPT &amp; FINANCIAL CLEARANCE</div>
            </div>

            {selectedInvoice ? (
              <div className="space-y-4 text-xs text-slate-700">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 p-4 rounded-xl bg-slate-50">
                  <div><strong>Student Name:</strong> {selectedInvoice.studentName}</div>
                  <div><strong>Student ID:</strong> {selectedInvoice.studentId}</div>
                  <div><strong>Invoice Ref:</strong> {selectedInvoice.id}</div>
                  <div><strong>Receipt Number:</strong> {selectedInvoice.receiptNumber || 'RCP-FCN-99210'}</div>
                  <div><strong>Fee Type:</strong> {selectedInvoice.feeType}</div>
                  <div><strong>Session:</strong> {selectedInvoice.session} ({selectedInvoice.semester})</div>
                </div>

                <div className="border-t border-b border-slate-200 py-3 flex flex-wrap justify-between gap-2 font-mono font-bold text-sm">
                  <span>Total Amount Paid:</span>
                  <span className="text-emerald-700">${selectedInvoice.amountPaid.toLocaleString()}</span>
                </div>

                <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-center font-bold">
                  {selectedInvoice.status === 'Paid'
                    ? 'OFFICIALLY CLEARED FOR SEMESTER EXAMINATIONS & CLINICAL RESIDENCY'
                    : `PARTIAL PAYMENT RECORDED — BALANCE DUE: $${(selectedInvoice.amountDue - selectedInvoice.amountPaid).toLocaleString()}`}
                </div>
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400 text-xs">
                Select an invoice from the Invoices tab to inspect or print the receipt.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: REPORTS */}
      {activeTab === 'reports' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-4">Revenue Breakdown by Departmental Levy</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>Tuition Fees:</span>
                  <span>$280,000 (82% collected)</span>
                </div>
                <div className="flex justify-between font-bold text-slate-700">
                  <span>Clinical Lab &amp; Consumables Levy:</span>
                  <span>$48,000 (94% collected)</span>
                </div>
                <div className="flex justify-between font-bold text-slate-700">
                  <span>Council Examination Indexing:</span>
                  <span>$16,500 (100% collected)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
