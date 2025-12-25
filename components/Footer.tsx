
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="p-8 text-center text-slate-400 text-sm">
      <p>&copy; {new Date().getFullYear()} SaveMyHair. All rights reserved.</p>
      <div className="mt-2 flex justify-center space-x-4">
        <a href="#" className="hover:text-emerald-600 transition-colors">Privacy</a>
        <a href="#" className="hover:text-emerald-600 transition-colors">Terms</a>
        <a href="#" className="hover:text-emerald-600 transition-colors">Support</a>
      </div>
    </footer>
  );
};

export default Footer;
