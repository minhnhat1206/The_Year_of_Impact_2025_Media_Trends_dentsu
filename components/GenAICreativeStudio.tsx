
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Upload, Wand2, RefreshCw, Image as ImageIcon, Loader2, Download } from 'lucide-react';
import { motion } from 'framer-motion';

// Initialize Gemini API
// Note: In a real app, this should be in a service file, but for this component we'll keep it self-contained
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const GenAICreativeStudio = () => {
  const [image, setImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sample images for quick testing
  const sampleImages = [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop", // Red Shoe
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop", // Headphones
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop"  // Watch
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSampleSelect = async (url: string) => {
    try {
      setLoading(true);
      const response = await fetch(url);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setGeneratedImage(null);
        setError(null);
        setLoading(false);
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      setError("Failed to load sample image");
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!image || !prompt) return;

    setLoading(true);
    setError(null);

    try {
      // Extract base64 data (remove "data:image/jpeg;base64," prefix)
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType
              }
            },
            {
              text: prompt
            }
          ]
        }
      });

      // Find the image part in the response
      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const base64EncodeString = part.inlineData.data;
            const newImageUrl = `data:image/png;base64,${base64EncodeString}`;
            setGeneratedImage(newImageUrl);
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) {
        throw new Error("No image generated. The model might have returned text instead.");
      }

    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200 my-16">
      <div className="bg-stone-900 p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-nobel-gold rounded-lg text-stone-900">
              <Wand2 size={20} />
            </div>
            <h3 className="font-serif text-2xl">The GenAI Creative Studio</h3>
          </div>
          <p className="text-stone-400 text-sm max-w-md">
            Experience the "Augmented Media Toolkit" (Trend 2). Upload a campaign asset and use AI to adapt it for different niches or contexts instantly.
          </p>
        </div>
        <div className="text-xs font-mono border border-stone-700 px-3 py-1 rounded-full text-nobel-gold">
          POWERED BY GEMINI 2.5
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Input */}
        <div className="space-y-6">
          
          {/* Image Selection */}
          <div className="space-y-4">
            <label className="block text-sm font-bold uppercase tracking-widest text-stone-500">1. Select Asset</label>
            
            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-stone-300 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-nobel-gold hover:bg-stone-50 transition-all group"
              >
                <div className="p-4 bg-stone-100 rounded-full mb-4 group-hover:bg-white group-hover:shadow-md transition-all">
                  <Upload className="text-stone-400 group-hover:text-nobel-gold" />
                </div>
                <p className="text-stone-600 font-medium">Click to upload campaign asset</p>
                <p className="text-stone-400 text-xs mt-2">or select a sample below</p>
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden border border-stone-200 h-64 bg-stone-100 group">
                <img src={image} alt="Original" className="w-full h-full object-contain" />
                <button 
                  onClick={() => { setImage(null); setGeneratedImage(null); }}
                  className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              accept="image/*" 
              className="hidden" 
            />

            {/* Samples */}
            {!image && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {sampleImages.map((url, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleSampleSelect(url)}
                    className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-stone-200 hover:border-nobel-gold transition-all relative"
                  >
                    <img src={url} alt={`Sample ${idx}`} className="w-full h-full object-cover" />
                    {loading && <div className="absolute inset-0 bg-white/50 flex items-center justify-center"><Loader2 className="animate-spin w-4 h-4" /></div>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Prompt Input */}
          <div className="space-y-4">
            <label className="block text-sm font-bold uppercase tracking-widest text-stone-500">2. Describe Adaptation</label>
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., 'Add a neon city background for a cyberpunk theme' or 'Change the product color to gold'"
                className="w-full p-4 rounded-xl border border-stone-300 focus:border-nobel-gold focus:ring-1 focus:ring-nobel-gold outline-none min-h-[120px] resize-none text-stone-800 placeholder:text-stone-400"
              />
              <div className="absolute bottom-4 right-4">
                <button
                  onClick={handleGenerate}
                  disabled={!image || !prompt || loading}
                  className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm transition-all ${
                    !image || !prompt || loading
                      ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                      : 'bg-stone-900 text-white hover:bg-nobel-gold hover:text-stone-900 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Wand2 size={16} />
                      Generate
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Result */}
        <div className="space-y-4">
          <label className="block text-sm font-bold uppercase tracking-widest text-stone-500">3. Result</label>
          <div className={`h-[500px] rounded-xl border-2 border-dashed flex items-center justify-center relative overflow-hidden bg-stone-50 ${generatedImage ? 'border-nobel-gold border-solid' : 'border-stone-200'}`}>
            {loading ? (
              <div className="text-center space-y-4">
                <div className="relative w-16 h-16 mx-auto">
                  <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-nobel-gold rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="text-stone-500 font-medium animate-pulse">AI is reimagining your asset...</p>
              </div>
            ) : generatedImage ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative w-full h-full group"
              >
                <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-end">
                  <a 
                    href={generatedImage} 
                    download="dentsu-genai-asset.png"
                    className="p-3 bg-white text-stone-900 rounded-full hover:bg-nobel-gold transition-colors shadow-lg"
                  >
                    <Download size={20} />
                  </a>
                </div>
              </motion.div>
            ) : (
              <div className="text-center text-stone-400 max-w-xs">
                <div className="mb-4 mx-auto w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center">
                  <ImageIcon size={32} className="opacity-50" />
                </div>
                <p>Generated asset will appear here.</p>
              </div>
            )}
            
            {error && (
              <div className="absolute inset-0 bg-white/90 flex items-center justify-center p-8 text-center">
                <div className="space-y-4">
                  <div className="text-red-500 font-bold text-xl">Generation Failed</div>
                  <p className="text-stone-600">{error}</p>
                  <button 
                    onClick={() => setError(null)}
                    className="px-4 py-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
