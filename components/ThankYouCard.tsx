
import React, { useState } from 'react';
import { Copy, Check, Camera, AlertTriangle } from 'lucide-react';

interface Props {
  email: string;
}

const ThankYouCard: React.FC<Props> = ({ email }) => {
  const [copied, setCopied] = useState(false);
  const supportEmail = "speakingtruth25@proton.me";
  const orderDate = new Date().toLocaleDateString();
  const orderTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const copyToClipboard = () => {
    navigator.clipboard.writeText(supportEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Warning Box */}
      <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-6 flex items-start space-x-4 shadow-md no-print">
        <div className="bg-rose-100 p-3 rounded-lg text-rose-600 shrink-0">
          <AlertTriangle size={24} />
        </div>
        <div>
          <h4 className="text-rose-900 font-black text-base mb-1 uppercase tracking-wider">MANDATORY STEP</h4>
          <p className="text-rose-800 text-sm leading-relaxed font-semibold">
            Please <span className="underline decoration-2 text-rose-900">SCREENSHOT THIS RECEIPT</span>. This is your official proof of purchase while your payment undergoes verification.
          </p>
        </div>
      </div>

      {/* Receipt UI */}
      <div className="bg-white receipt-border shadow-2xl p-8 md:p-12 text-slate-900 font-mono-receipt relative overflow-hidden">
        {/* Subtle Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-900"></div>
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-1">SaveMyHair.online</h2>
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.3em] font-bold">Official Digital Receipt</p>
          <div className="my-6 border-t-2 border-double border-slate-200 w-full"></div>
          <div className="text-sm space-y-1 font-bold">
            <p className="flex justify-between"><span>ORDER ID:</span> <span>#{Math.floor(100000 + Math.random() * 900000)}</span></p>
            <p className="flex justify-between"><span>CUSTOMER:</span> <span>{email}</span></p>
            <p className="flex justify-between"><span>DATE:</span> <span>{orderDate}</span></p>
            <p className="flex justify-between"><span>TIME:</span> <span>{orderTime}</span></p>
          </div>
        </div>

        {/* Table */}
        <div className="space-y-4 mb-8">
          <div className="flex justify-between border-b-2 border-slate-900 pb-2 font-black text-sm uppercase">
            <span>DESCRIPTION</span>
            <div className="flex space-x-8">
              <span>QTY</span>
              <span>PRICE</span>
            </div>
          </div>
          
          <div className="flex justify-between text-sm py-2 font-bold">
            <span className="max-w-[150px]">HAIRLOSS GUIDE (V1)</span>
            <div className="flex space-x-12">
              <span>1</span>
              <span>$20.00</span>
            </div>
          </div>
          
          <div className="border-t-2 border-slate-900 pt-4 flex justify-between font-black text-xl">
            <span>TOTAL AMOUNT:</span>
            <span>$20.00 USD</span>
          </div>
        </div>

        {/* Updated Message with requested phrasing */}
        <div className="text-center space-y-5 mb-8">
          <div className="bg-slate-50 border-l-4 border-slate-900 p-5 rounded-r-lg text-left">
            <p className="text-[14px] leading-relaxed font-bold text-slate-900">
              Payment processes are currently taking 2-3 days due to Christmas and New Years. Please be patient. I will still email you a guide while you wait for the verification! thankyou so much.
            </p>
          </div>
          
          <div className="flex justify-center items-center space-x-4 no-print">
             <div className="flex items-center space-x-2 text-sm text-slate-900 font-sans font-black bg-slate-100 px-4 py-2 rounded-lg">
               <Camera size={20} className="text-slate-900" /> 
               <span>SCREENSHOT NOW FOR SECURITY</span>
             </div>
          </div>
        </div>

        {/* Action Section */}
        <div className="bg-slate-50 p-6 rounded-2xl text-center border border-slate-200 shadow-inner">
          <p className="text-[11px] uppercase tracking-widest text-slate-500 mb-4 font-black">Manual Guide Request</p>
          
          <div className="flex flex-col items-center">
            <button 
              onClick={copyToClipboard}
              className="group flex items-center space-x-4 bg-white border-2 border-slate-900 px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-95 mb-4"
            >
              <span className="font-black text-lg text-slate-900">{supportEmail}</span>
              {copied ? <Check size={20} className="text-emerald-600" /> : <Copy size={20} className="text-slate-400 group-hover:text-slate-900" />}
            </button>
            <p className="text-sm text-slate-800 leading-snug font-sans font-bold px-2">
              Shoot us an email to receive your guide instantly. If you don't reach out, our system will automatically deliver it to your inbox after processing.
            </p>
          </div>
        </div>

        {/* High Visibility Bolder Notice Footer */}
        <div className="mt-10 pt-8 border-t-4 border-double border-slate-200 text-center">
          <div className="space-y-6">
            <div className="bg-amber-100 p-6 rounded-2xl border-2 border-amber-300 shadow-sm">
              <p className="text-[16px] md:text-[18px] text-amber-950 uppercase font-black tracking-tight leading-tight">
                PAYMENT PROCESSES ARE CURRENTLY TAKING 2-3 DAYS DUE TO CHRISTMAS AND NEW YEARS. PLEASE BE PATIENT.
              </p>
            </div>
            
            <div className="bg-slate-900 p-5 rounded-2xl">
              <p className="text-[14px] md:text-[16px] text-white font-black leading-tight uppercase tracking-widest">
                VERIFICATION IN PROGRESS: YOU WILL GET FULL ACCESS SOON.
              </p>
            </div>
            
            <div className="pt-4">
              <p className="text-3xl md:text-4xl font-black uppercase tracking-[-0.02em] text-emerald-900 drop-shadow-sm">
                THANK YOU FOR YOUR TRUST!
              </p>
              <p className="text-xs font-bold text-emerald-600 mt-2 tracking-[0.3em] uppercase">Welcome to the journey</p>
            </div>
          </div>
          
          <div className="mt-10 text-[10px] text-slate-400 font-bold uppercase tracking-[0.5em]">
            REF: SMH-{Date.now().toString(36).toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYouCard;
