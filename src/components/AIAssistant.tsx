import React, { useState, useEffect } from 'react';
import { Sparkles, Brain, ArrowRight, Lightbulb, Shield, Leaf, Mic, MicOff } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { Device, SmartSuggestion } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_SUGGESTIONS: SmartSuggestion[] = [
  { id: '1', text: 'Consider lowering living room blinds to reduce cooling costs by 15%.', type: 'energy' },
  { id: '2', text: 'You frequently arm the system at 11:15 PM. Want to automate this?', type: 'security' },
  { id: '3', text: 'Air quality in the kitchen is lower than usual. Toggle air purifier?', type: 'comfort' },
];

interface AIAssistantProps {
  devices: Device[];
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ devices }) => {
  const [suggestions, setSuggestions] = useState<SmartSuggestion[]>(INITIAL_SUGGESTIONS);
  const [isListening, setIsListening] = useState(false);
  const [generating, setGenerating] = useState(false);

  const generateAITip = async () => {
    setGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const deviceContext = devices.map(d => `${d.name} is ${d.status}`).join(', ');
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: `You are a smart home optimization AI. Based on these devices: ${deviceContext}, provide 3 concise, actionable smart home tips (one for security, one for energy, one for comfort). Format as a simple array of objects with 'text' and 'type' keys.` }] }],
        config: {
          responseMimeType: 'application/json',
        }
      });

      const text = response.text;
      const data = JSON.parse(text || '[]');
      if (Array.isArray(data)) {
        setSuggestions(data.map((tip: any, i: number) => ({
          ...tip,
          id: `ai-${Date.now()}-${i}`
        })));
      }
    } catch (error) {
      console.error('AI Error:', error);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-12 grid-rows-6 gap-4 h-full p-2">
      {/* AI Voice Core */}
      <div className="col-span-4 row-span-6 bg-slate-900 border border-slate-800 rounded-[2.5rem] flex flex-col items-center justify-center p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
        
        <div className="relative mb-8">
          <motion.div
            animate={isListening ? { scale: [1, 1.4, 1], opacity: [0.1, 0.4, 0.1] } : {}}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="absolute inset-0 rounded-full bg-blue-500 blur-3xl"
          />
          <motion.div
             animate={isListening ? { rotate: 360 } : {}}
             transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
             className="absolute -inset-4 border-2 border-dashed border-blue-500/20 rounded-full"
          />
          <button
            onClick={() => setIsListening(!isListening)}
            className={cn(
              "relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all duration-700",
              isListening 
                ? "bg-blue-600 shadow-[0_0_80px_rgba(37,99,235,0.6)]" 
                : "bg-slate-950 border border-slate-700 hover:border-blue-500/50"
            )}
          >
            {isListening ? <Mic className="w-12 h-12 text-white" /> : <MicOff className="w-12 h-12 text-slate-500" />}
          </button>
        </div>

        <div className="text-center relative z-10">
          <h2 className="text-2xl font-black tracking-tighter mb-2 uppercase italic text-blue-400">NEURAL_CORE</h2>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-8">Ready for command</p>
          <div className="flex gap-1 justify-center h-4 items-end">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={isListening ? { height: [4, 16, 8, 20, 6] } : { height: 4 }}
                transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                className="w-1.5 bg-blue-500 rounded-full opacity-60"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Suggestion Feed */}
      <div className="col-span-8 row-span-6 flex flex-col gap-4 h-full">
        <div className="flex items-center justify-between px-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Active Intelligence</h2>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Contextual optimization feeds</p>
          </div>
          <button
            onClick={generateAITip}
            disabled={generating}
            className="p-3 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-800 transition-all disabled:opacity-50"
          >
            <Brain className={cn("w-6 h-6 text-blue-400", generating && "animate-pulse")} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
          <AnimatePresence>
            {suggestions.map((tip, idx) => (
              <motion.div
                key={tip.id}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group flex items-center gap-6 p-6 rounded-[2rem] bg-slate-900/60 border border-slate-800 hover:border-blue-500/30 transition-all shadow-xl"
              >
                <div className={cn(
                  "w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center border",
                  tip.type === 'energy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  tip.type === 'security' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-blue-500/10 text-blue-400 border-blue-500/20'
                )}>
                  {tip.type === 'energy' ? <Leaf /> : tip.type === 'security' ? <Shield /> : <Lightbulb />}
                </div>
                <div className="flex-1">
                  <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.3em] mb-1">{tip.type}</p>
                  <p className="text-sm font-semibold leading-tight text-slate-200">{tip.text}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-700 group-hover:text-blue-500 transition-colors" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
