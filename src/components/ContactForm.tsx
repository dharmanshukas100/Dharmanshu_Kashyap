import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Terminal, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [logs, setLogs] = useState<string[]>(['WAITING_FOR_INPUT...']);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-3), `> ${msg}`]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    addLog('INITIALIZING_UPLINK...');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

    //   console.log(JSON.stringify(formData))
    console.log(response);

      const data = await response.json();
      if (data.status === 'success') {
        setStatus('success');
        addLog('DATA_PACKET_SENT_SUCCESSFULLY');
        addLog(data.message);
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('UPLINK_FAILURE');
      }
    } catch (err) {
      setStatus('error');
      addLog('ERROR: CONNECTION_TIMEOUT_OR_REJECTED');
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="glass-card overflow-hidden border-white/10"
      >
        {/* Terminal Header */}
        <div className="bg-white/5 border-b border-white/10 px-4 py-2 flex items-center justify-between">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
          <div className="text-[10px] font-mono text-white/30 tracking-widest flex items-center gap-2">
            <Terminal size={12} /> SECURE_COMMS_CHANNEL
          </div>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2 group">
                <label className="block text-[10px] font-mono text-brand-cyan uppercase tracking-widest ml-1">
                  Node_ID / Name
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter alias..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/30 outline-none transition-all placeholder:text-white/20"
                />
              </div>
              <div className="space-y-2 group">
                <label className="block text-[10px] font-mono text-brand-cyan uppercase tracking-widest ml-1">
                  Return_Path / Email
                </label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@domain.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/30 outline-none transition-all placeholder:text-white/20"
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="block text-[10px] font-mono text-brand-cyan uppercase tracking-widest ml-1">
                Data_Payload / Message
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                placeholder="Initialize transmission content..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/30 outline-none transition-all resize-none placeholder:text-white/20"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
              <button
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                className={cn(
                  "relative w-full sm:w-auto px-8 py-3 rounded-lg font-bold uppercase text-xs tracking-widest transition-all overflow-hidden flex items-center justify-center gap-2 group",
                  status === 'success' 
                    ? "bg-brand-green text-black" 
                    : "bg-brand-cyan text-black hover:shadow-[0_0_20px_rgba(0,255,245,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                <AnimatePresence mode="wait">
                  {status === 'submitting' ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="animate-spin" size={16} /> TRANSMITTING...
                    </motion.div>
                  ) : status === 'success' ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2 size={16} /> TRANSMITTED
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="idle"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      EXECUTE_SEND <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {/* Status Logs */}
              <div className="flex-1 w-full p-3 bg-black/40 rounded border border-white/5 font-mono text-[10px] text-white/40 overflow-hidden">
                {logs.map((log, i) => (
                  <div key={i} className={cn(
                    "mb-1", 
                    log.includes('SUCCESS') && "text-brand-green",
                    log.includes('ERROR') && "text-red-400"
                  )}>
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
