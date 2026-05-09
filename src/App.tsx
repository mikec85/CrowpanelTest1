import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Shield, Camera, Sparkles, LogOut, Settings, Clock, Battery } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { SecurityPanel } from './components/SecurityPanel';
import { CameraFeeds } from './components/CameraFeeds';
import { AIAssistant } from './components/AIAssistant';
import { INITIAL_DEVICES } from './constants';
import { Device, AlarmStatus } from './types';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'dashboard' | 'security' | 'cameras' | 'ai';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES);
  const [alarmStatus, setAlarmStatus] = useState<AlarmStatus>('DISARMED');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDevice = (id: string) => {
    setDevices(prev => prev.map(d => {
      if (d.id === id) {
        const newValue = !d.value;
        return {
          ...d,
          value: newValue,
          status: newValue ? (d.type === 'light' ? 'On' : 'Locked') : (d.type === 'light' ? 'Off' : 'Unlocked')
        };
      }
      return d;
    }));
  };

  const handleAlarmChange = (status: AlarmStatus) => {
    setAlarmStatus(status);
  };

  return (
    <div className="w-screen h-screen bg-slate-950 text-slate-100 font-sans p-6 overflow-hidden flex flex-col gap-6 select-none">
      {/* Header Section */}
      <header className="flex justify-between items-center h-16 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 shadow-xl">
            <Shield className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">CrowPanel <span className="text-blue-500">AI</span></h1>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">ESP32-P4 System Active</p>
          </div>
        </div>
        
        <div className="flex-1 mx-12">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-500/10 border border-blue-500/30 rounded-full py-2 px-6 flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap"
          >
            <span className="animate-pulse w-2 h-2 rounded-full bg-blue-400 shrink-0"></span>
            <p className="text-xs text-blue-200 font-medium truncate">
              {activeTab === 'ai' ? "AI Analysis Active: Monitoring pattern shifts..." : "AI Suggestion: Lower bedroom temperature to 68°F for better sleep."}
            </p>
          </motion.div>
        </div>

        <div className="text-right flex items-center gap-4">
          <div className="text-2xl font-light tabular-nums leading-none">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Tuesday</span>
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">{currentTime.toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {activeTab === 'dashboard' && <Dashboard devices={devices} onToggleDevice={toggleDevice} />}
            {activeTab === 'security' && <SecurityPanel status={alarmStatus} onStatusChange={handleAlarmChange} />}
            {activeTab === 'cameras' && <CameraFeeds />}
            {activeTab === 'ai' && <AIAssistant devices={devices} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation & Status Bar */}
      <footer className="h-20 shrink-0 flex items-center justify-between gap-6 px-2">
        <div className="flex gap-3 bg-slate-900/50 p-2 rounded-[2rem] border border-slate-800 shadow-xl overflow-x-auto">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Control' },
            { id: 'security', icon: Shield, label: 'Security' },
            { id: 'cameras', icon: Camera, label: 'Vision' },
            { id: 'ai', icon: Sparkles, label: 'AI Core' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300",
                activeTab === item.id 
                  ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" 
                  : "text-slate-500 hover:text-slate-300 bg-slate-950/50"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6 text-[10px] text-slate-600 font-mono tracking-wider">
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> MQTT: CON</span>
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> WIFI: CROW_P4</span>
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <div className="flex gap-4">
            <span>VER: 4.1.0-P4</span>
            <span className="text-blue-500 font-bold">SYSTEM SECURE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
