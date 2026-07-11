"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Layers, CopyX, CheckCircle2, AlertTriangle, Fingerprint } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ResultsDashboardProps {
  data: any;
}

export default function ResultsDashboard({ data }: ResultsDashboardProps) {
  const { images, similarities, duplicate_groups, stats } = data;

  const getImageById = (id: string) => images.find((img: any) => img.id === id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar Stats */}
      <div className="lg:col-span-1 space-y-4">
        <Card className="p-5 border-zinc-800 bg-zinc-900/40 relative overflow-hidden group hover:border-indigo-500/50 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-indigo-500/0 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <h3 className="text-zinc-400 font-medium text-sm mb-4 relative z-10">Analysis Overview</h3>
          <div className="space-y-4 relative z-10">
            <div className="flex justify-between items-end">
              <div className="text-sm text-zinc-500">Total Analyzed</div>
              <div className="text-2xl font-bold text-zinc-100">{stats.total_images}</div>
            </div>
            <div className="flex justify-between items-end group/item">
              <div className="text-sm text-zinc-500">Exact Duplicates</div>
              <div className="text-2xl font-bold text-red-400 group-hover/item:scale-110 group-hover/item:text-red-300 transition-transform">{stats.exact_duplicates || 0}</div>
            </div>
            <div className="flex justify-between items-end group/item">
              <div className="text-sm text-zinc-500">Near Duplicates</div>
              <div className="text-2xl font-bold text-amber-400 group-hover/item:scale-110 group-hover/item:text-amber-300 transition-transform">{stats.near_duplicates || 0}</div>
            </div>
            <div className="flex justify-between items-end group/item">
              <div className="text-sm text-zinc-500">Visually Similar</div>
              <div className="text-2xl font-bold text-indigo-400 group-hover/item:scale-110 group-hover/item:text-indigo-300 transition-transform">{stats.visually_similar || 0}</div>
            </div>
            <div className="h-px bg-zinc-800 my-2" />
            <div className="flex justify-between items-end">
              <div className="text-sm text-zinc-500">Processing Time</div>
              <div className="text-lg font-medium text-zinc-300">{stats.processing_time_ms}ms</div>
            </div>
          </div>
        </Card>

        <Card className="p-5 border-zinc-800 bg-zinc-900/40 relative overflow-hidden group hover:border-emerald-500/50 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-emerald-500/20 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-1000 ease-out pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-emerald-500/30 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700 ease-out pointer-events-none delay-100" />

          <h3 className="text-zinc-400 font-medium text-sm mb-4 flex items-center gap-2 relative z-10">
            <Fingerprint className="w-4 h-4" /> Hash Intelligence
          </h3>
          <div className="space-y-3 relative z-10">
            {[
              { name: 'Average Hash', desc: 'Structure comparison' },
              { name: 'Perceptual Hash', desc: 'Frequency domain analysis' },
              { name: 'Difference Hash', desc: 'Gradient checking' },
              { name: 'Wavelet Hash', desc: 'Multi-resolution analysis' }
            ].map((hash, i) => (
              <motion.div 
                key={i} 
                initial={{ x: -10, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 hover:bg-zinc-800/50 p-2 -mx-2 rounded-lg transition-colors cursor-default"
              >
                <div className="relative">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 relative z-10 bg-zinc-900 rounded-full" />
                  <div className="absolute inset-0 bg-emerald-500 rounded-full blur-[4px] opacity-50" />
                </div>
                <div>
                  <div className="text-sm text-zinc-200 group-hover:text-emerald-50 transition-colors">{hash.name}</div>
                  <div className="text-[10px] text-zinc-500">{hash.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3">
        <Tabs defaultValue="duplicates" className="w-full">
          <TabsList className="bg-zinc-900/80 border border-zinc-800 p-1 mb-6 h-auto">
            <TabsTrigger value="duplicates" className="text-zinc-400 py-2 data-[state=active]:bg-zinc-800 data-[state=active]:text-white">
              <CopyX className="w-4 h-4 mr-2" />
              Duplicates
              <Badge variant="secondary" className="ml-2 bg-zinc-700 text-zinc-100">{duplicate_groups.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="similar" className="text-zinc-400 py-2 data-[state=active]:bg-zinc-800 data-[state=active]:text-white">
              <Layers className="w-4 h-4 mr-2" />
              Similarities
              <Badge variant="secondary" className="ml-2 bg-zinc-700 text-zinc-100">{similarities.length}</Badge>
            </TabsTrigger>
            <TabsTrigger value="gallery" className="text-zinc-400 py-2 data-[state=active]:bg-zinc-800 data-[state=active]:text-white">
              All Assets
            </TabsTrigger>
          </TabsList>

          <TabsContent value="duplicates" className="mt-0">
            {duplicate_groups.length === 0 ? (
              <div className="text-center py-20 bg-zinc-900/20 rounded-xl border border-zinc-800 border-dashed">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-zinc-200">No Duplicates Found</h3>
                <p className="text-zinc-500">Your visual assets are completely unique.</p>
              </div>
            ) : (
              <div className="space-y-8">
                {duplicate_groups.map((group: string[], idx: number) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="p-6 border-zinc-800 bg-zinc-900/30 overflow-hidden relative">
                      <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-medium text-white flex items-center gap-2">
                            Duplicate Group #{idx + 1}
                          </h3>
                          <p className="text-sm text-zinc-500">{group.length} exact matches found in this cluster</p>
                        </div>
                        <Badge className="bg-red-950 text-red-400 border border-red-800/50 hover:bg-red-900 shadow-sm shadow-red-900/20">Action Required</Badge>
                      </div>
                      
                      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                        {group.map((id) => {
                          const img = getImageById(id);
                          return img ? (
                            <div key={id} className="min-w-[200px] w-[200px] space-y-2">
                              <div className="aspect-square rounded-lg overflow-hidden bg-zinc-950 border border-zinc-800">
                                <img src={`http://localhost:8000${img.url}`} alt={img.filename} className="w-full h-full object-cover" />
                              </div>
                              <div className="text-xs text-zinc-300 font-medium truncate">{img.filename}</div>
                              <div className="text-[10px] text-zinc-400 font-mono bg-zinc-950 p-1.5 rounded border border-zinc-700 truncate shadow-inner">
                                {img.hashes.average_hash}
                              </div>
                            </div>
                          ) : null;
                        })}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="similar" className="mt-0">
            {similarities.length === 0 ? (
              <div className="text-center py-20 bg-zinc-900/20 rounded-xl border border-zinc-800 border-dashed">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-zinc-200">No Similarities Found</h3>
              </div>
            ) : (
              <div className="space-y-4">
                {similarities.map((sim: any, idx: number) => {
                  const img1 = getImageById(sim.image1_id);
                  const img2 = getImageById(sim.image2_id);
                  if (!img1 || !img2) return null;
                  
                  const matchType = sim.match_type;
                  let badgeText = "Visually Similar";
                  let badgeColor = "bg-indigo-500/20 text-indigo-400";
                  let progressColor = "[&>div>div]:bg-indigo-500";
                  let valueColor = "text-indigo-400";

                  if (matchType === "exact") {
                    badgeText = "Exact Duplicate";
                    badgeColor = "bg-red-500/20 text-red-400";
                    progressColor = "[&>div>div]:bg-red-500";
                    valueColor = "text-red-400";
                  } else if (matchType === "near") {
                    badgeText = "Near Duplicate";
                    badgeColor = "bg-amber-500/20 text-amber-400";
                    progressColor = "[&>div>div]:bg-amber-500";
                    valueColor = "text-amber-400";
                  }
                  
                  return (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`flex items-center gap-6 p-4 rounded-xl border ${matchType === 'exact' ? 'border-red-900/50 bg-red-950/10' : matchType === 'near' ? 'border-amber-900/50 bg-amber-950/10' : 'border-zinc-800 bg-zinc-900/20'}`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-20 rounded-lg overflow-hidden border border-zinc-700 bg-zinc-950">
                          <img src={`http://localhost:8000${img1.url}`} className="w-full h-full object-cover" />
                        </div>
                        <div className="w-20 h-20 rounded-lg overflow-hidden border border-zinc-700 bg-zinc-950">
                          <img src={`http://localhost:8000${img2.url}`} className="w-full h-full object-cover" />
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-sm font-medium text-white flex items-center gap-2">
                            Similarity Match
                            <Badge className={`${badgeColor} border-0 h-5 text-[10px]`}>{badgeText}</Badge>
                          </div>
                          <div className={`text-sm font-bold ${valueColor}`}>
                            {sim.similarity_score.toFixed(1)}%
                          </div>
                        </div>
                        <Progress value={sim.similarity_score} className={`h-1.5 ${progressColor} bg-zinc-900 border-none`} />
                        <div className="flex justify-between mt-2 text-xs text-zinc-500">
                          <span className="truncate max-w-[120px]">{img1.filename}</span>
                          <span>vs</span>
                          <span className="truncate max-w-[120px]">{img2.filename}</span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="gallery" className="mt-0">
            <ScrollArea className="h-[600px] pr-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {images.map((img: any) => (
                  <div key={img.id} className="group rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 relative">
                    <div className="aspect-square">
                      <img src={`http://localhost:8000${img.url}`} alt={img.filename} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3 bg-zinc-950">
                      <p className="text-xs text-zinc-300 truncate mb-1" title={img.filename}>{img.filename}</p>
                      <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                        <span>{img.metadata.size[0]}x{img.metadata.size[1]}</span>
                        <span>•</span>
                        <span>{img.metadata.file_size_kb.toFixed(1)} KB</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
