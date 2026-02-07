'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

// 1. Define the Shape of the Data (Matches your SQL Table)
interface Scan {
  id: number;
  created_at: string;     // Supabase default
  scanned_at: string;     // Our custom column
  visitor_name: string;   // Note: snake_case from DB
  visitor_contact: string;
  status: string;
  metadata: any;
}

// Initialize Client-side Supabase
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function Dashboard() {
  const [scans, setScans] = useState<Scan[]>([]);

  useEffect(() => {
    // 1. Initial Fetch
    const fetchScans = async () => {
      const { data, error } = await supabase
        .from('scans')
        .select('*')
        .order('scanned_at', { ascending: false });
      
      if (error) console.error('Error fetching scans:', error);
      if (data) setScans(data as Scan[]);
    };

    fetchScans();

    // 2. Real-time Subscription
    const channel = supabase
      .channel('realtime_scans')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'scans' }, (payload) => {
        // Add new scan to top of list instantly
        const newScan = payload.new as Scan;
        setScans((prev) => [newScan, ...prev]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 p-8 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold font-mono tracking-tight">DS COMMAND CENTER</h1>
          <div className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-mono border border-green-500/20 animate-pulse">
            ● LIVE FEED ACTIVE
          </div>
        </div>

        <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/50 backdrop-blur">
          <table className="w-full text-left">
            <thead className="bg-zinc-900 border-b border-zinc-800">
              <tr>
                <th className="p-4 text-xs text-zinc-400 font-mono">TIME</th>
                <th className="p-4 text-xs text-zinc-400 font-mono">NAME</th>
                <th className="p-4 text-xs text-zinc-400 font-mono">CONTACT</th>
                <th className="p-4 text-xs text-zinc-400 font-mono">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {scans.map((scan) => (
                <tr key={scan.id} className="hover:bg-zinc-800/50 transition-colors">
                  <td className="p-4 font-mono text-sm text-zinc-500">
                    {scan.scanned_at ? new Date(scan.scanned_at).toLocaleTimeString() : 'Just now'}
                  </td>
                  <td className="p-4 font-medium text-white">{scan.visitor_name}</td>
                  <td className="p-4 text-zinc-400">{scan.visitor_contact}</td>
                  <td className="p-4">
                    <span className="bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded text-xs border border-indigo-500/20 font-mono">
                      {scan.status}
                    </span>
                  </td>
                </tr>
              ))}
              {scans.length === 0 && (
                 <tr>
                   <td colSpan={4} className="p-8 text-center text-zinc-600 italic">
                     Waiting for incoming signals...
                   </td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}