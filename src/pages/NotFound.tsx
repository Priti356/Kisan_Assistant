import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
        <Sprout className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900">404</h1>
      <p className="text-base text-slate-600 max-w-md">
        यह पेज उपलब्ध नहीं है। कृपया किसान वॉयस एआई के मुख्य पृष्ठ पर लौटें।
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>होम पेज पर जाएं</span>
      </Link>
    </div>
  );
};

export default NotFound;
