
import React, { useState } from 'react';
import { ArrowRight, Mail, Loader2 } from 'lucide-react';

interface Props {
  onNext: (email: string) => void;
}

const EmailEntry: React.FC<Props> = ({ onNext }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (trimmedEmail) {
      setIsLoading(true);
      try {
        // Sending data to the requested ActivePieces webhook
        await fetch('https://cloud.activepieces.com/api/v1/webhooks/9tBlG0ssFu1KEW0TpXl7y', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            email: trimmedEmail,
            timestamp: new Date().toISOString(),
            source: 'SaveMyHair Landing Page'
          }),
        });
      } catch (error) {
        console.error('Error sending data to webhook:', error);
        // We continue to show the receipt even if the webhook fails 
        // to ensure a smooth user experience.
      } finally {
        setIsLoading(false);
        onNext(trimmedEmail);
      }
    }
  };

  return (
    <div className="glass-card rounded-3xl shadow-xl p-8 md:p-12 text-center border border-white/50 animate-in fade-in zoom-in duration-500">
      <div className="mb-6 flex justify-center">
        <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl">
          <Mail size={32} />
        </div>
      </div>
      <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">View Your Receipt</h2>
      <p className="text-slate-600 mb-8 max-w-sm mx-auto">
        Please enter the email address you used at checkout to confirm your order details and receive your guide.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <input
            type="email"
            required
            disabled={isLoading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-lg disabled:opacity-50"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 hover:bg-slate-800 transition-colors active:scale-[0.98] disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Verifying...</span>
            </>
          ) : (
            <>
              <span>Confirm & View Receipt</span>
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default EmailEntry;
