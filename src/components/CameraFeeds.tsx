import React, { useState } from 'react';
import { Camera, RefreshCw, Maximize2 } from 'lucide-react';
import { CAMERA_STREAMS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const CameraFeeds: React.FC = () => {
  const [activeCam, setActiveCam] = useState(CAMERA_STREAMS[0]);

  return (
    <div className="flex flex-col h-full p-2 space-y-4">
      <div className="flex items-center justify-between px-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Security Vision</h2>
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Active nodes • {CAMERA_STREAMS.length} Channels</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-xl flex items-center gap-4 px-4">
           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-bold uppercase text-emerald-500">System Link OK</span>
           </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-4 overflow-hidden">
        {/* Main Feed */}
        <div className="col-span-9 relative group bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl">
          <motion.img
            key={activeCam.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={activeCam.url}
            alt={activeCam.name}
            className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-10 flex flex-col justify-end">
            <div className="flex items-end justify-between">
              <div>
                <span className="px-3 py-1 bg-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest mb-3 inline-block shadow-lg">REC: {activeCam.name}</span>
                <h3 className="text-3xl font-black tracking-tighter">CAM_FEED_0{CAMERA_STREAMS.indexOf(activeCam) + 1}</h3>
              </div>
              <button className="p-5 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all">
                <Maximize2 className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
          {/* Scanline Effect */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.05)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%]" />
        </div>

        {/* Thumbnail Selector */}
        <div className="col-span-3 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
          {CAMERA_STREAMS.map((stream) => (
            <button
              key={stream.id}
              onClick={() => setActiveCam(stream)}
              className={cn(
                "relative h-40 rounded-[2rem] overflow-hidden border-4 transition-all flex-shrink-0 group",
                activeCam.id === stream.id ? "border-blue-500 ring-4 ring-blue-500/10" : "border-slate-800 grayscale opacity-60 hover:opacity-100"
              )}
            >
              <img src={stream.url} alt={stream.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-slate-950/90 text-center border-t border-white/5">
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">{stream.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
