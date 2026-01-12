
import React, { useState } from 'react';
import { InputForm } from './components/InputForm.tsx';
import { LoadingScreen } from './components/LoadingScreen.tsx';
import { TechPackDisplay } from './components/TechPackDisplay.tsx';
import { useGemini } from './hooks/useGemini.ts';
import type { TechPack } from './types.ts';

type View = 'form' | 'loading' | 'techpack';

export default function App() {
  const [view, setView] = useState<View>('form');
  const [techPackData, setTechPackData] = useState<TechPack | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { generateTechPack, isLoading } = useGemini();

  const handleGenerate = async (frontImage: string, backImage: string, prompt: string) => {
    setView('loading');
    setError(null);
    try {
      const data = await generateTechPack(frontImage, backImage, prompt);
      if (data) {
        setTechPackData(data);
        setView('techpack');
      } else {
        throw new Error('Received empty data from AI. Please try refining your prompt.');
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setView('form');
    }
  };

  const handleCloseTechPack = () => {
    setView('form');
    setTechPackData(null);
  };

  const renderView = () => {
    switch (view) {
      case 'loading':
        return <LoadingScreen />;
      case 'techpack':
        return techPackData && <TechPackDisplay initialData={techPackData} onClose={handleCloseTechPack} />;
      case 'form':
      default:
        return <InputForm onGenerate={handleGenerate} error={error} />;
    }
  };

  return (
    <div className="min-h-screen w-full">
      {renderView()}
    </div>
  );
}
