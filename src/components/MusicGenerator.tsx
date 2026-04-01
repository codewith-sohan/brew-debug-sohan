import { useState } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { Music, Loader2, Play, Square } from 'lucide-react';
import { useAppContext } from '../store';

export default function MusicGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const { addToast } = useAppContext();

  const generateMusic = async () => {
    if (!process.env.GEMINI_API_KEY) {
      addToast('Gemini API Key is missing.');
      return;
    }

    setIsGenerating(true);
    addToast('Brewing your cafe vibe track... This takes about 30s.');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const response = await ai.models.generateContentStream({
        model: "lyria-3-clip-preview",
        contents: "Generate a 30-second lo-fi hip hop chill cafe vibe track with subtle warm vinyl crackle.",
      });

      let audioBase64 = "";
      let mimeType = "audio/wav";

      for await (const chunk of response) {
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!parts) continue;
        for (const part of parts) {
          if (part.inlineData?.data) {
            if (!audioBase64 && part.inlineData.mimeType) {
              mimeType = part.inlineData.mimeType;
            }
            audioBase64 += part.inlineData.data;
          }
        }
      }

      if (audioBase64) {
        const binary = atob(audioBase64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: mimeType });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        
        const audio = new Audio(url);
        audio.onended = () => setIsPlaying(false);
        setAudioElement(audio);
        
        addToast('Track ready! Click play to listen.');
      } else {
        addToast('Failed to generate audio data.');
      }
    } catch (error) {
      console.error(error);
      addToast('Error generating music.');
    } finally {
      setIsGenerating(false);
    }
  };

  const togglePlay = () => {
    if (!audioElement) return;
    
    if (isPlaying) {
      audioElement.pause();
      setIsPlaying(false);
    } else {
      audioElement.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!audioUrl ? (
        <button
          onClick={generateMusic}
          disabled={isGenerating}
          className="bg-navy border border-gold text-gold p-3 rounded-full shadow-lg hover:bg-ink transition-colors flex items-center justify-center group relative"
          title="Generate Cafe Vibe Track"
        >
          {isGenerating ? <Loader2 size={20} className="animate-spin" /> : <Music size={20} />}
          
          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-ink border border-mid text-cream text-xs px-3 py-1.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Generate Lo-Fi Track
          </div>
        </button>
      ) : (
        <div className="bg-navy border border-gold rounded-full p-1 flex items-center gap-2 shadow-lg">
          <button
            onClick={togglePlay}
            className="bg-gold text-ink p-2 rounded-full hover:bg-gold-light transition-colors"
          >
            {isPlaying ? <Square size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>
          <div className="px-3 font-mono text-xs text-gold flex items-center gap-2">
            <span>Cafe Vibe</span>
            {isPlaying && (
              <div className="flex gap-1 items-end h-3">
                <div className="w-1 bg-gold animate-[bounce_1s_infinite] h-full"></div>
                <div className="w-1 bg-gold animate-[bounce_1.2s_infinite] h-2/3"></div>
                <div className="w-1 bg-gold animate-[bounce_0.8s_infinite] h-full"></div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
