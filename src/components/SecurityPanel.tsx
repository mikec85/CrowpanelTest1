import React, { useState } from 'react';
import { Shield, ShieldAlert, ShieldCheck, Delete, X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AlarmStatus } from '../types';
import { cn } from '../lib/utils';

interface SecurityPanelProps {
  status: AlarmStatus;
  onStatusChange: (status: AlarmStatus) => void;
}

export const SecurityPanel: React.FC<SecurityPanelProps> = ({ status, onStatusChange }) => {
  const [code, setCode] = useState('');
  const [showKeypad, setShowKeypad] = useState(false);
  const correctCode = '1234'; 

  const handleNumberClick = (num: string) => {
    if (code.length < 4) {
      const newCode = code + num;
      setCode(newCode);
      if (newCode === correctCode) {
        onStatusChange('DISARMED');
        setCode('');
        setShowKeypad(false);
      }
    }
  };

  const handleClear = () => setCode('');

  const getStatusColor = () => {
    switch (status) {
      case 'DISARMED': return 'text-emerald-400';
      case 'ARMED_HOME':
      case 'ARMED_AWAY': return 'text-amber-500';
      case 'TRIGGERED': return 'text-red-500';
      default: return 'text-blue-400';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'DISARMED': return <ShieldCheck className="w-16 h-16" />;
      case 'TRIGGERED': return <ShieldAlert className="w-16 h-16" />;
      default: return <Shield className="w-16 h-16" />;
    }
  };

  return (
    <div className="grid grid-cols-12 grid-rows-6 gap-4 h-full p-2">
      {/* Alarm Status Card */}
      <div className="col-span-5 row-span-6 bg-slate-900/60 rounded-[2.5rem] border border-slate-800 p-8 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden group">
        <div className={cn(
          "absolute top-0 left-0 w-full h-1 shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-colors",
          status === 'DISARMED' ? 'bg-emerald-500 shadow-emerald-500/50' : 'bg-amber-500 shadow-amber-500/50'
        )} />
        
        <div className="w-full flex justify-between items-start">
          <div>
            <h2 className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Security Node</h2>
            <div className="flex items-center gap-3">
              <span className={cn("text-3xl font-black tracking-tighter uppercase", getStatusColor())}>{status.split('_')[0]}</span>
              {status !== 'DISARMED' && <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded border border-amber-500/20 font-bold uppercase">{status.split('_')[1]}</span>}
            </div>
          </div>
          <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700">
             {React.cloneElement(getStatusIcon() as React.ReactElement, { className: cn("w-8 h-8", getStatusColor()) })}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center py-6">
          <div className="flex gap-3 mb-8">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                animate={code.length > i ? { scale: 1.2, backgroundColor: '#fff' } : { scale: 1, backgroundColor: '#1e293b' }}
                className="w-4 h-4 rounded-full border border-slate-700 shadow-inner"
              />
            ))}
          </div>
          
          <div className="grid grid-cols-3 gap-3 w-full">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'CLEAR', 0, 'DEL'].map((val) => (
              <button
                key={val}
                onClick={() => {
                  if (typeof val === 'number') handleNumberClick(val.toString());
                  else if (val === 'CLEAR') handleClear();
                  else if (val === 'DEL') setCode(c => c.slice(0, -1));
                }}
                className={cn(
                  "h-14 rounded-2xl flex items-center justify-center text-xl font-bold transition-all active:scale-90",
                  typeof val === 'number' 
                    ? "bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700" 
                    : "text-[10px] uppercase font-black tracking-widest text-slate-500 hover:text-slate-300"
                )}
              >
                {val === 'DEL' ? <Delete className="w-5 h-5" /> : val}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full grid grid-cols-2 gap-3 pt-6 border-t border-slate-800/50">
          <button 
             onClick={() => onStatusChange('ARMED_AWAY')}
             className="bg-slate-800/50 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 border border-slate-700 hover:bg-slate-800 hover:text-white transition-all"
          >
            Arm Away
          </button>
          <button 
             onClick={() => onStatusChange('ARMED_HOME')}
             className="bg-slate-800/50 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 border border-slate-700 hover:bg-slate-800 hover:text-white transition-all"
          >
            Arm Home
          </button>
        </div>
      </div>

      {/* Info Card Sidebar */}
      <div className="col-span-7 row-span-6 grid grid-rows-3 gap-4">
        <div className="bg-slate-900/60 border border-slate-800 rounded-[2.5rem] p-8 flex items-center gap-8 shadow-xl">
          <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
             <ShieldCheck className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">Perimeter Secure</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">All 14 entry points report closed status. Biometric locks active.</p>
          </div>
        </div>
        
        <div className="bg-slate-900/60 border border-slate-800 rounded-[2.5rem] p-8 flex items-center gap-8 shadow-xl">
           <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
             <Clock className="w-8 h-8 text-amber-500" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">Recent Activity</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">Front door unlocked by <span className="text-slate-300">"User: Mike"</span> at 14:22 PM.</p>
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-[2.5rem] p-8 flex items-center gap-8 shadow-xl overflow-hidden relative group">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,rgba(59,130,246,0.1),transparent)]" />
           <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
             <X className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">Emergency Protocols</h3>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">Voice silent alarm active. Direct link to local authorities established.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
