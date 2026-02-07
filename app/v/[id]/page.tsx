'use client';

import { useState } from 'react';
import { motion } from 'framer-motion'; 
import { submitScan } from '@/app/actions'; // IMPORTANT: This imports your Phase 4 file
import { useParams } from 'next/navigation';

export default function ScannerPage() {
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    
    // Create the data object to send to the server
    const data = {
      venueId: Number(params?.id), 
      visitorName: formData.get('name') as string,
      visitorContact: formData.get('contact') as string,
      metaData: { purpose: formData.get('purpose') }
    };

    try {
      // Call the Server Action
      const res = await submitScan(data);
      if (res?.success) {
        setSuccess(true);
      } else {
        alert("Scan failed. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("System Error. Check console.");
    }
    
    setLoading(false);
  }

  // If scan is successful, show this screen
  if (success) return <SuccessScreen />;

  // Otherwise, show the scanner form
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl shadow-indigo-500/10"
      >
        <div className="mb-8 text-center">
          <div className="h-2 w-20 bg-indigo-500 mx-auto rounded-full mb-4 animate-pulse" />
          <h1 className="text-2xl font-bold text-white tracking-tight">DS SCANNER</h1>
          <p className="text-zinc-500 text-sm mt-2">Secure Identity Capture</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Full Name</label>
            <input 
              name="name" 
              required
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Mobile / Email</label>
            <input 
              name="contact" 
              required
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="+1 234 567 890"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Purpose (Optional)</label>
            <input 
              name="purpose" 
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-4 rounded-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? 'ENCRYPTING...' : 'CONFIRM IDENTITY'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

function SuccessScreen() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-green-500 rounded-full mx-auto flex items-center justify-center mb-6"
        >
          <svg className="w-10 h-10 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
        <h2 className="text-white text-2xl font-bold">Verified.</h2>
        <p className="text-zinc-500 mt-2">You may proceed.</p>
      </div>
    </div>
  )
}