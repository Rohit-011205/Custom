import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── TELEMETRY & SYSTEM LEDGER DATA MATRIX ──
const CORE_METRICS = [
  { id: "metric-1", label: "Network Throughput", value: "4.82 Gbps", status: "Nominal", waveColor: "#7a8c5c" },
  { id: "metric-2", label: "PID Control Variance", value: "±0.042%", status: "Optimized", waveColor: "#c5b291" },
  { id: "metric-3", label: "Ledger Sync Latency", value: "12.4 ms", status: "Synchronized", waveColor: "#8da36b" }
];

const METRIC_LOGS = [
  { id: "log-1", timestamp: "22:10:02", module: "DOGESH Robotics", payload: "PID loop initialized; motor feedback current holding steady at 1.25A.", status: "SUCCESS" },
  { id: "log-2", timestamp: "22:08:45", module: "CoinMap Analytics", payload: "Cryptographic portfolio state index updated via secure institutional websocket relay.", status: "SYNCED" },
  { id: "log-3", timestamp: "22:05:12", module: "Aetherial Studios", payload: "Spatial UI interface rendering buffer completed; high-end ambient textures active.", status: "NOMINAL" },
  { id: "log-4", timestamp: "21:58:30", module: "Helix Systems", payload: "Distributed firmware architecture state logged; 8051/ESP32 sensor array responding.", status: "STABLE" }
];

export default function LuxuryAnalyticsLedger() {
  const [selectedLog, setSelectedLog] = useState(null);
  const [activeTab, setActiveTab] = useState('LIVE_STREAM');
  const [pulseActive, setPulseActive] = useState(true);

  // Decorative micro-flicker heartbeat for telemetry realism
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseActive(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 md:py-36 px-6 md:px-16 lg:px-24 bg-[#14110c] text-[#f5f0e8] relative overflow-hidden font-sans select-none antialiased">
      
      {/* AMBIENT GLOW BACKDROPS */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#7a8c5c]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#c5b291]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1350px] mx-auto relative z-10">
        
        {/* LUXURY LEDGER TITLE ASSEMBLAGE */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/5 pb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className={`w-2 h-2 rounded-full transition-colors duration-500 ${pulseActive ? 'bg-[#7a8c5c]' : 'bg-[#7a8c5c]/40'}`} />
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#7a8c5c] font-bold">
                SYSTEM TELEMETRY · COUTURE INTERFACE
              </p>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl font-extralight tracking-tight leading-[1.05]">
              Real-Time Metrics <br />
              <span className="italic font-light text-[#c5b291]">& Live System Ledger</span>
            </h2>
          </div>
          
          {/* TAB ARCHITECTURE SYSTEM CONTROLLER */}
          <div className="flex gap-4 border border-white/10 p-1 rounded-xl bg-white/[0.02] backdrop-blur-sm">
            {['LIVE_STREAM', 'ARCHIVAL_BLOCKS'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-lg text-[9px] tracking-[0.25em] uppercase font-bold transition-all duration-300 ${
                  activeTab === tab ? "bg-[#7a8c5c] text-white shadow-md" : "text-white/40 hover:text-white/70"
                }`}
              >
                {tab.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* ── CENTRAL TELEMETRY GRID WITH 3D PERSPECTIVE SKEW ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start [perspective:1400px]">
          
          {/* LEFT TELEMETRY CARDS PANEL (4 COLUMNS) */}
          <div className="lg:col-span-4 space-y-6 flex flex-col">
            <div className="text-[10px] tracking-[0.3em] text-[#7a8c5c] font-bold uppercase mb-2 block">// CRITICAL NODES</div>
            
            {CORE_METRICS.map((metric) => (
              <motion.div
                key={metric.id}
                whileHover={{ transform: "translateZ(15px) rotateY(-4deg)", scale: 1.02 }}
                style={{ transformStyle: "preserve-3d" }}
                className="bg-white/[0.02] backdrop-blur-md border border-white/10 p-6 rounded-2xl relative overflow-hidden group transition-all duration-500 shadow-xl"
              >
                {/* Dynamic Wave Signal Visual Accent Line */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-[3px] transition-transform duration-500 scale-x-50 group-hover:scale-x-100 origin-left"
                  style={{ backgroundColor: metric.waveColor }}
                />

                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] tracking-widest text-white/40 uppercase font-mono">{metric.label}</span>
                  <span className="text-[9px] tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[#a9bfa1]">
                    {metric.status}
                  </span>
                </div>

                <div className="font-serif text-3xl font-light text-[#f5f0e8] group-hover:text-[#c5b291] transition-colors duration-300">
                  {metric.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT ASYMMETRICAL LEDGER STREAM CANVAS (8 COLUMNS) */}
          <div 
            className="lg:col-span-8 bg-white/[0.01] backdrop-blur-lg border border-white/5 p-8 rounded-3xl shadow-2xl relative overflow-hidden"
            style={{ clipPath: 'polygon(0 0, 100% 1%, 100% 100%, 0 99%)' }}
          >
            <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em]">OPERATIONAL DATA PIPELINE</h4>
                <p className="text-[9px] text-white/40 uppercase tracking-wider mt-0.5">Cryptographically signed system transaction blocks</p>
              </div>
              <div className="text-[9px] font-mono text-[#7a8c5c] bg-[#7a8c5c]/10 border border-[#7a8c5c]/20 px-3 py-1 rounded-md animate-pulse">
                ● RELAY ACTIVE
              </div>
            </div>

            {/* LIVE RELAY LOG ROWS */}
            <div className="space-y-4">
              {METRIC_LOGS.map((log) => (
                <div
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className="border border-white/5 bg-white/[0.01] p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.03] hover:border-[#7a8c5c]/40 transition-all duration-300 group/row"
                >
                  <div className="flex items-start gap-4 max-w-xl">
                    <span className="text-[10px] font-mono text-[#c5b291] pt-0.5 tracking-wider">{log.timestamp}</span>
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-white group-hover/row:text-[#7a8c5c] transition-colors">{log.module}</h5>
                      <p className="text-xs text-white/50 font-light tracking-wide line-clamp-1 mt-0.5">{log.payload}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end border-t md:border-t-0 border-white/5 pt-2 md:pt-0">
                    <span className="text-[9px] font-mono tracking-widest text-white/30 uppercase">// BLK-{log.id.toUpperCase()}</span>
                    <span className="text-xs text-[#7a8c5c] group-hover/row:translate-x-1.5 transition-transform font-bold">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── LEVEL 2 DETAILED STREAM MODAL BLOCKS ── */}
      <AnimatePresence>
        {selectedLog && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLog(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-[2000]"
            />

            <div className="fixed inset-0 flex items-center justify-center z-[2001] p-4 pointer-events-none">
              <motion.div
                initial={{ scale: 0.94, opacity: 0, rotateX: 6 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                exit={{ scale: 0.94, opacity: 0, rotateX: 6 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
                className="bg-[#1c1812] text-[#f5f0e8] w-full max-w-[500px] rounded-2xl p-8 shadow-[0_50px_100px_rgba(0,0,0,0.8)] pointer-events-auto border border-white/10 relative overflow-hidden"
              >
                {/* Radial Accent Spotlight */}
                <div className="absolute -top-12 -right-12 w-44 h-44 bg-[#c5b291]/10 rounded-full blur-3xl pointer-events-none" />

                <button 
                  onClick={() => setSelectedLog(null)}
                  className="absolute top-6 right-6 text-white/40 hover:text-white text-[9px] tracking-[0.25em] uppercase font-bold transition-colors"
                >
                  DISMISS VECTOR ×
                </button>

                <div className="mb-6 mt-4">
                  <span className="text-[8px] tracking-[0.25em] bg-[#7a8c5c]/20 text-[#b5cca9] border border-[#7a8c5c]/30 px-3 py-1 rounded font-black uppercase inline-block">
                    {selectedLog.status}
                  </span>
                  <h4 className="font-serif text-2xl font-light text-white tracking-tight mt-3">{selectedLog.module}</h4>
                  <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mt-1">
                    BLOCK RELAY TIMESTAMP: <span className="text-[#c5b291] font-bold">{selectedLog.timestamp}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-[9px] font-mono text-white/30 uppercase tracking-[0.2em]">DECRYPTED TELEMETRY PAYLOAD:</div>
                  <p className="text-xs text-white/70 leading-relaxed font-light bg-black/40 p-5 rounded-xl border border-white/5 tracking-wide font-mono">
                    {selectedLog.payload}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-white/30 uppercase tracking-[0.15em] text-[9px]">LEDGER RECORD</span>
                    <span className="text-[#c5b291] text-[10px]">SECURE_SHA256_VERIFIED</span>
                  </div>
                  <button 
                    onClick={() => setSelectedLog(null)}
                    className="w-full bg-[#7a8c5c] text-white py-3.5 rounded-xl text-[9px] tracking-[0.3em] uppercase font-bold hover:bg-[#8da36b] transition-all duration-300 shadow-md"
                  >
                    CLOSE DIAGNOSTIC NODE
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}