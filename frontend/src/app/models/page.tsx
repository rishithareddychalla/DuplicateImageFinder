"use client";

import { Server, Save, CheckCircle2, Hash, BrainCircuit, Database, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

export default function ModelsPage() {
  const [models, setModels] = useState({
    avgHash: true,
    pHash: true,
    dHash: true,
    wHash: true,
    openClip: false,
    faiss: true
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedModels = localStorage.getItem('visionvault_models');
    if (savedModels) {
      setModels(JSON.parse(savedModels));
    }
  }, []);

  const handleToggle = (key: keyof typeof models) => {
    setModels(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    localStorage.setItem('visionvault_models', JSON.stringify(models));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const ModelCard = ({ id, title, desc, icon: Icon, isBeta = false, activeColor = "border-indigo-500" }: any) => {
    const isActive = models[id as keyof typeof models];
    
    return (
      <Card className={`p-5 transition-all duration-300 relative overflow-hidden bg-zinc-900/40 border ${isActive ? activeColor + ' shadow-[0_0_20px_-5px_rgba(99,102,241,0.2)]' : 'border-zinc-800'}`}>
        {isActive && (
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        )}
        <div className="flex items-start justify-between z-10 relative">
          <div className="flex gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isActive ? 'bg-indigo-500/20 text-indigo-400' : 'bg-zinc-800/50 text-zinc-500'}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-white">{title}</h3>
                {isBeta && <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 text-[10px]">BETA</Badge>}
                {isActive && !isBeta && <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px]">ACTIVE</Badge>}
              </div>
              <p className="text-sm text-zinc-400 max-w-sm">{desc}</p>
            </div>
          </div>
          <Switch 
            checked={isActive} 
            onCheckedChange={() => handleToggle(id as keyof typeof models)}
            className="data-[state=checked]:bg-indigo-500"
          />
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 overflow-hidden relative pb-20">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5 pointer-events-none" />
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10 pt-16">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-xl">
                <Server className="w-8 h-8 text-indigo-400" />
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Model Pipeline</h1>
                <p className="text-zinc-400 text-lg">
                  Configure the active intelligence models used during asset analysis.
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/">
              <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 text-zinc-300 h-11 px-6">
                Back to Dashboard
              </Button>
            </Link>
            <Button 
              onClick={handleSave} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[150px] h-11 px-6"
            >
              {saved ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-2" /> Applied
                </motion.div>
              ) : (
                <span className="flex items-center">
                  <Save className="w-5 h-5 mr-2" /> Save Pipeline
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-medium text-white mb-4 flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-indigo-400" /> 
              Deep Learning Models
            </h2>
            <div className="grid gap-4">
              <ModelCard 
                id="openClip"
                title="OpenCLIP (ViT-B/32)"
                desc="State-of-the-art semantic embedding model for conceptual similarity matching."
                icon={BrainCircuit}
                isBeta={true}
              />
              <ModelCard 
                id="faiss"
                title="FAISS Vector Indexing"
                desc="GPU-accelerated vector database for high-throughput semantic search clustering."
                icon={Database}
              />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-medium text-white mb-4 flex items-center gap-2">
              <Hash className="w-5 h-5 text-emerald-400" /> 
              Classical Hash Algorithms
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ModelCard 
                id="avgHash"
                title="Average Hash (aHash)"
                desc="Extremely fast structural comparison. Good for identical images."
                icon={Cpu}
                activeColor="border-emerald-500/50"
              />
              <ModelCard 
                id="pHash"
                title="Perceptual Hash (pHash)"
                desc="Frequency domain analysis. Resilient to color and compression changes."
                icon={Cpu}
                activeColor="border-emerald-500/50"
              />
              <ModelCard 
                id="dHash"
                title="Difference Hash (dHash)"
                desc="Gradient checking algorithm. Highly accurate and computationally cheap."
                icon={Cpu}
                activeColor="border-emerald-500/50"
              />
              <ModelCard 
                id="wHash"
                title="Wavelet Hash (wHash)"
                desc="Multi-resolution frequency analysis using Haar wavelets."
                icon={Cpu}
                activeColor="border-emerald-500/50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
