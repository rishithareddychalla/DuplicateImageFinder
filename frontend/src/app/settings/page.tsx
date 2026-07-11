"use client";

import { Settings, Save, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  const [duplicateThreshold, setDuplicateThreshold] = useState([95]);
  const [nearDuplicateThreshold, setNearDuplicateThreshold] = useState([85]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const dup = localStorage.getItem('visionvault_dup_threshold');
    const near = localStorage.getItem('visionvault_near_threshold');
    if (dup) setDuplicateThreshold([parseFloat(dup)]);
    if (near) setNearDuplicateThreshold([parseFloat(near)]);
  }, []);

  const handleSave = () => {
    localStorage.setItem('visionvault_dup_threshold', duplicateThreshold[0].toString());
    localStorage.setItem('visionvault_near_threshold', nearDuplicateThreshold[0].toString());
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 flex flex-col items-center justify-center p-6">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5 pointer-events-none" />
      
      <div className="w-full max-w-2xl z-10">
        <div className="mb-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-xl mx-auto mb-6">
            <Settings className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-4">Platform Settings</h1>
          <p className="text-zinc-400 text-lg">
            Tune the underlying parameters for visual intelligence analysis.
          </p>
        </div>

        <Card className="p-8 border-zinc-800 bg-zinc-900/40 backdrop-blur-md mb-8">
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-medium text-white">Exact Duplicate Threshold</h3>
                  <p className="text-sm text-zinc-500">Minimum similarity score to cluster images as exact duplicates.</p>
                </div>
                <div className="text-xl font-bold text-red-400">{duplicateThreshold[0]}%</div>
              </div>
              <Slider 
                value={duplicateThreshold} 
                onValueChange={(val) => setDuplicateThreshold(Array.isArray(val) ? Array.from(val) : [val])} 
                max={100} 
                min={80} 
                step={0.5}
                className="[&_[role=slider]]:border-red-500 [&_[data-slot=progress-indicator]]:bg-red-500"
              />
            </div>

            <div className="h-px bg-zinc-800" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-medium text-white">Near Duplicate Threshold</h3>
                  <p className="text-sm text-zinc-500">Minimum similarity score to flag images as potentially similar.</p>
                </div>
                <div className="text-xl font-bold text-indigo-400">{nearDuplicateThreshold[0]}%</div>
              </div>
              <Slider 
                value={nearDuplicateThreshold} 
                onValueChange={(val) => setNearDuplicateThreshold(Array.isArray(val) ? Array.from(val) : [val])} 
                max={99} 
                min={50} 
                step={0.5}
                className="[&_[role=slider]]:border-indigo-500 [&_[data-slot=progress-indicator]]:bg-indigo-500"
              />
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between">
          <Link href="/">
            <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 text-zinc-300">
              Back to Dashboard
            </Button>
          </Link>
          
          <Button 
            onClick={handleSave} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[140px]"
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2" /> Saved
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" /> Save Changes
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
