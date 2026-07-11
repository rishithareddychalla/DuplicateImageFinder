"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileImage, Settings, Activity, Server, Zap, RefreshCw, AlertTriangle, ShieldCheck, DownloadCloud } from 'lucide-react';
import ImageUploader from '@/components/ImageUploader';
import ResultsDashboard from '@/components/ResultsDashboard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import axios from 'axios';
import Link from 'next/link';

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
  };

  const processImages = async () => {
    if (files.length === 0) return;
    
    setIsProcessing(true);
    setError(null);
    setResults(null);
    
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });

    try {
      const dup = localStorage.getItem('visionvault_dup_threshold') || '95';
      const near = localStorage.getItem('visionvault_near_threshold') || '85';
      
      formData.append('duplicate_threshold', dup);
      formData.append('near_duplicate_threshold', near);

      const response = await axios.post('http://localhost:8000/api/process', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResults(response.data);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred during processing.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetSession = () => {
    setFiles([]);
    setResults(null);
    setError(null);
  };

  const exportReport = () => {
    if (!results) return;
    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `visionvault_report_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 overflow-hidden relative">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5 pointer-events-none" />
      
      <header className="sticky top-0 z-50 border-b border-zinc-800/50 bg-[#09090b]/60 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight">VisionVault AI</span>
            <Badge variant="outline" className="ml-2 bg-indigo-500/10 text-indigo-400 border-indigo-500/20 text-[10px] uppercase tracking-wider font-medium">Enterprise Beta</Badge>
          </div>
          
          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
            <Link href="/" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
              <Activity className="w-4 h-4" /> Dashboard
            </Link>
            <Link href="/models" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
              <Server className="w-4 h-4" /> Models
            </Link>
            <Link href="/settings" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
              <Settings className="w-4 h-4" /> Settings
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 relative z-10">
        <AnimatePresence mode="wait">
          {!results && (
            <motion.div
              key="uploader"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">
                  Visual Asset Intelligence
                </h1>
                <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                  Detect duplicates, analyze perceptual hashes, and cluster semantic similarities using enterprise-grade models.
                </p>
              </div>

              <Card className="border-zinc-800/50 bg-zinc-900/50 backdrop-blur-sm overflow-hidden p-1 shadow-2xl">
                <ImageUploader 
                  files={files} 
                  onUpload={handleUpload} 
                  isProcessing={isProcessing} 
                  onProcess={processImages}
                />
              </Card>

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-start gap-3 text-red-400"
                >
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="text-sm">{error}</div>
                </motion.div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                {[
                  { icon: FileImage, title: 'Multi-Hash Analysis', desc: 'Average, Perceptual, Difference & Wavelet hashing in parallel.' },
                  { icon: ShieldCheck, title: 'Production Ready', desc: 'FastAPI backend powered by FAISS for high-throughput semantic search.' },
                  { icon: Zap, title: 'Real-time Processing', desc: 'Instant feedback with beautiful interactive dashboards.' }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="flex flex-col items-center text-center p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 relative overflow-hidden group hover:border-indigo-500/30 transition-colors"
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/0 via-indigo-500/0 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mb-4 text-zinc-300 group-hover:text-indigo-400 group-hover:scale-110 transition-all duration-300">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-medium text-zinc-100 mb-2">{feature.title}</h3>
                    <p className="text-sm text-zinc-500">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {results && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white">Analysis Results</h2>
                  <p className="text-zinc-400 text-sm">Processed {results.stats.total_images} assets in {results.stats.processing_time_ms}ms</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button onClick={exportReport} variant="outline" className="bg-zinc-900 border-zinc-700 text-indigo-400 hover:bg-zinc-800 hover:text-indigo-300 shadow-md">
                    <DownloadCloud className="w-4 h-4 mr-2" /> Export JSON
                  </Button>
                  <Button onClick={resetSession} variant="outline" className="bg-zinc-900 border-zinc-700 text-zinc-100 hover:bg-zinc-800 hover:text-white shadow-md">
                    <RefreshCw className="w-4 h-4 mr-2" /> New Analysis
                  </Button>
                </div>
              </div>

              <ResultsDashboard data={results} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
