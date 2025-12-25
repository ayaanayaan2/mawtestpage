
import React, { useState } from 'react';
import Header from './components/Header';
import ThankYouCard from './components/ThankYouCard';
import EmailEntry from './components/EmailEntry';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [userEmail, setUserEmail] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleEmailSubmit = (email: string) => {
    setUserEmail(email);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <Header />

      <main className="flex-grow flex items-center justify-center p-4 md:p-8 relative z-10">
        <div className="max-w-2xl w-full">
          {!isSubmitted ? (
            <EmailEntry onNext={handleEmailSubmit} />
          ) : (
            <ThankYouCard email={userEmail} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
