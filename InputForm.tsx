
import React, { useState } from 'react';
import { ImageUploader } from './ImageUploader.tsx';

interface InputFormProps {
  onGenerate: (frontImage: string, backImage: string, prompt: string) => void;
  error: string | null;
}

export const InputForm: React.FC<InputFormProps> = ({ onGenerate, error }) => {
  const [frontImage, setFrontImage] = useState<string | null>(null);
  const [backImage, setBackImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (frontImage && backImage && prompt) {
      onGenerate(frontImage, backImage, prompt);
    }
  };

  const isFormValid = !!frontImage && !!backImage && prompt.trim().length > 0;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl w-full space-y-8 bg-white p-8 sm:p-10 rounded-xl shadow-md">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Create New Tech Pack</h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600">
            Upload your 2D fashion sketches and describe your garment to generate a professional tech pack draft powered by AI.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Fashion Sketches</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageUploader id="front-sketch" title="Front View Sketch" onImageUpload={(base64) => setFrontImage(base64)} />
              <ImageUploader id="back-sketch" title="Back View Sketch" onImageUpload={(base64) => setBackImage(base64)} />
            </div>
          </div>

          <div>
            <label htmlFor="design-prompt" className="block text-xl font-semibold text-gray-800">Design Prompt</label>
            <div className="mt-4">
              <textarea
                id="design-prompt"
                name="design-prompt"
                rows={6}
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Describe your garment in detail..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Tip: Include specifics like fabric weight, seam types, and finishing details for the most accurate tech pack generation.
            </p>
          </div>

          <div className="text-center">
            <button
              type="submit"
              disabled={!isFormValid}
              className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Generate Tech Pack
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
