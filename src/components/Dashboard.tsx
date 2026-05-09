import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Lightbulb, Thermometer, Droplets, Zap, Camera, Lock, ArrowUpRight } from 'lucide-react';
import { Device } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const mockData = [
  { time: '00:00', usage: 1.2 },
  { time: '04:00', usage: 0.8 },
  { time: '08:00', usage: 2.1 },
  { time: '12:00', usage: 3.5 },
  { time: '16:00', usage: 2.8 },
  { time: '20:00', usage: 3.2 },
  { time: '23:59', usage: 1.5 },
];

interface DashboardProps {
  devices: Device[];
  onToggleDevice: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ devices, onToggleDevice }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'light': return <Lightbulb className="w-6 h-6" />;
      case 'thermostat': return <Thermometer className="w-6 h-6" />;
      case 'lock': return <Lock className="w-6 h-6" />;
      case 'camera': return <Camera className="w-6 h-6" />;
      case 'sensor': return <Droplets className="w-6 h-6" />;
      default: return <Zap className="w-6 h-6" />;
    }
  };

  return (
    <div className="grid grid-cols-12 grid-rows-6 gap-4 h-full p-2">
      {/* Energy Usage Chart - Large Bento Item */}
      <div className="col-span-8 row-span-4 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] opacity-50 group-hover:opacity-100 transition-opacity"></div>
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div>
            <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Grid Performance</h3>
            <p className="text-3xl font-bold flex items-baseline gap-2">
              1.2 <span className="text-xs text-slate-500 font-medium tracking-normal">kW/h Live</span>
              <span className="text-xs text-emerald-400 font-bold flex items-center bg-emerald-400/10 px-2 py-0.5 rounded-full border border-emerald-400/20">
                <ArrowUpRight className="w-3 h-3" /> Optimal
              </span>
            </p>
          </div>
          <div className="flex gap-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
              <div key={i} className={cn(
                "w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-bold transition-all",
                i === 2 ? "bg-blue-600 text-white" : "bg-slate-950/50 text-slate-500 border border-slate-800"
              )}>{day}</div>
            ))}
          </div>
        </div>
        <div className="flex-1 min-h-[160px] relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" hide />
              <YAxis hide />
              <Tooltip
                contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '16px', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area
                type="monotone"
                dataKey="usage"
                stroke="#3b82f6"
                strokeWidth={4}
                fillOpacity={1}
                fill="url(#colorUsage)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Thermostat Widget */}
      <div className="col-span-4 row-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between shadow-xl group hover:border-blue-500/50 transition-colors">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
             <Thermometer className="w-5 h-5 text-blue-400" />
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase">Climate</span>
        </div>
        <div>
          <p className="text-4xl font-bold tracking-tighter">72°F</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Cooling Mode</p>
          </div>
        </div>
      </div>

      {/* Humidity Widget */}
      <div className="col-span-4 row-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-5 flex flex-col justify-between shadow-xl">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
             <Droplets className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase">Environment</span>
        </div>
        <div>
          <p className="text-4xl font-bold tracking-tighter">45%</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Air Quality Good</p>
        </div>
      </div>

      {/* Mini Device Grid - Bottom Row */}
      <div className="col-span-12 row-span-2 flex gap-4 overflow-x-auto pb-2 h-full">
        {devices.map((device) => (
          <motion.button
            key={device.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onToggleDevice(device.id)}
            className={cn(
              "min-w-[180px] p-5 rounded-3xl border transition-all flex flex-col justify-between text-left h-full",
              device.value
                ? "bg-white border-white text-slate-950 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-600"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center",
              device.value ? "bg-slate-950/10" : "bg-slate-800"
            )}>
              {React.cloneElement(getIcon(device.type) as React.ReactElement, {
                className: cn("w-5 h-5", device.value ? "text-slate-950" : "text-slate-500")
              })}
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">{device.name}</p>
              <p className="text-[9px] font-bold uppercase opacity-60 tracking-[0.1em]">{device.status}</p>
            </div>
          </motion.button>
        ))}
        <button className="min-w-[180px] p-5 rounded-3xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center gap-2 text-slate-600 hover:border-slate-700 hover:text-slate-500 transition-all">
           <Zap className="w-6 h-6" />
           <span className="text-[10px] font-bold uppercase">Add Integration</span>
        </button>
      </div>
    </div>
  );
};
