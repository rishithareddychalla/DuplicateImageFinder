"use client";

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, X, FileImage, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  files: File[];
  onUpload: (files: File[]) => void;
  isProcessing: boolean;
  onProcess: () => void;
}

export default function ImageUploader({ files, onUpload, isProcessing, onProcess }: ImageUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onUpload([...files, ...acceptedFiles]);
  }, [files, onUpload]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({ 
    onDrop,
    accept: { 
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'] 
    },
    multiple: true,
    noClick: files.length > 0
  });

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    onUpload(newFiles);
  };

  return (
    <div className="flex flex-col h-[500px] bg-zinc-950/50 rounded-xl">
      {files.length === 0 ? (
        <div 
          {...getRootProps()} 
          className={cn(
            "flex-1 flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl transition-all duration-500 cursor-pointer m-4 relative overflow-hidden group",
            isDragActive 
              ? "border-indigo-500 bg-indigo-500/10 scale-[0.98]" 
              : "border-zinc-800 hover:border-indigo-500/50 hover:bg-zinc-900/80 hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.2)]"
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <input {...getInputProps()} />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
            className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mb-6 shadow-2xl border border-zinc-800 group-hover:border-indigo-500/50 transition-colors z-10"
          >
            <UploadCloud className="w-12 h-12 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
          </motion.div>
          <h3 className="text-2xl font-semibold text-zinc-200 mb-2 z-10">
            {isDragActive ? "Drop assets here..." : "Drag & drop assets"}
          </h3>
          <p className="text-zinc-500 text-sm text-center max-w-sm z-10">
            Supports JPG, PNG, WebP up to 50MB. Upload bulk collections for semantic intelligence and duplicate clustering.
          </p>
          <Button variant="secondary" className="mt-8 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white pointer-events-none z-10 shadow-lg">
            Browse Local Assets
          </Button>
        </div>
      ) : (
        <div {...getRootProps()} className="flex flex-col h-full relative overflow-hidden">
          <input {...getInputProps()} />
          
          {/* Drag Overlay for Gallery View */}
          {isDragActive && (
            <div className="absolute inset-0 bg-indigo-900/40 backdrop-blur-sm z-50 flex flex-col items-center justify-center rounded-xl border-2 border-indigo-500 border-dashed">
               <UploadCloud className="w-16 h-16 text-indigo-400 mb-4 animate-bounce" />
               <h3 className="text-2xl font-semibold text-white shadow-sm">Drop to add to batch</h3>
            </div>
          )}
          
          {isProcessing && (
            <motion.div 
              initial={{ top: '-10%' }}
              animate={{ top: '110%' }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
              className="absolute left-0 right-0 h-1 bg-indigo-500 shadow-[0_0_25px_5px_rgba(99,102,241,0.6)] z-50 pointer-events-none"
            />
          )}
          <div className="p-4 border-b border-zinc-800 flex flex-col md:flex-row md:items-center justify-between bg-zinc-900/50 rounded-t-xl gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center">
                <FileImage className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-medium text-zinc-200">{files.length} Assets Staged</h3>
                <p className="text-xs text-zinc-500">Ready for visual intelligence processing</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
              {isProcessing && (
                <div className="flex items-center gap-2 mr-4 text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  >
                    <Loader2 className="w-3 h-3" />
                  </motion.div>
                  <motion.span
                    key={Math.floor(Date.now() / 800) % 4}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[180px]"
                  >
                    {["Initializing Engine...", "Calculating Hashes...", "Extracting Features...", "Clustering Duplicates..."][Math.floor(Date.now() / 800) % 4] || "Clustering Duplicates..."}
                  </motion.span>
                </div>
              )}

              <div className="flex items-center gap-3 w-full md:w-auto relative z-[60]">
                <Button onClick={open} variant="outline" size="sm" className="bg-transparent border-zinc-700 hover:bg-zinc-800 text-zinc-300 w-full md:w-auto">
                  Add More
                </Button>
                <Button 
                  onClick={onProcess} 
                  disabled={isProcessing}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)] w-full md:w-auto"
                >
                  {isProcessing ? 'Processing Pipeline' : 'Run Analysis Pipeline'}
                </Button>
              </div>
            </div>
          </div>
          
          <ScrollArea className="flex-1 p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              <AnimatePresence>
                {files.map((file, i) => (
                  <motion.div
                    key={`${file.name}-${i}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="group relative aspect-square rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800"
                  >
                    {/* Object URL is created just for preview */}
                    <img 
                      src={URL.createObjectURL(file)} 
                      alt="preview" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                      onLoad={(e) => URL.revokeObjectURL(e.currentTarget.src)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={() => removeFile(i)}
                        className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-red-500 rounded-full text-white backdrop-blur-md transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-2 left-2 right-2">
                        <p className="text-xs text-zinc-300 truncate">{file.name}</p>
                        <p className="text-[10px] text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
