'use client';

import { useState } from 'react';
import UploadIcon from '@/app/components/UploadIcon';
import DescriptionIcon from '@/app/components/DescriptionIcon';

export default function Home() {
  const [tab, setTab] = useState<'upload' | 'describe'>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [quote, setQuote] = useState<{ price: number; eta: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleGetQuote = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock pricing logic - in reality this would call backend
    const basePrice = file ? 5000 : 3000; // $50 or $30 in cents
    const price = basePrice + Math.floor(Math.random() * 2000); // Random variation
    const eta = 24 + Math.floor(Math.random() * 48); // 24-72 hours

    setQuote({ price, eta });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900">
            Printloco
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Distributed Manufacturing Network
          </p>
        </header>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex border-b pb-4">
            <button
              onClick={() => setTab('upload')}
              className={`flex-1 text-center py-2 ${tab === 'upload'
                ? 'border-b-2 border-indigo-500 text-indigo-600'
                : 'text-gray-500 hover:text-gray-700'}`}
            >
              Upload File
            </button>
            <button
              onClick={() => setTab('describe')}
              className={`flex-1 text-center py-2 ${tab === 'describe'
                ? 'border-b-2 border-indigo-500 text-indigo-600'
                : 'text-gray-500 hover:text-gray-700'}`}
            >
              Describe Request
            </button>
          </div>

          <div className="mt-6">
            {tab === 'upload' ? (
              <UploadTab file={file} onFileChange={handleFileChange} />
            ) : (
              <DescribeTab description={description} onDescriptionChange={setDescription} />
            )}
          </div>

          <div className="mt-8">
            {!quote && !loading ? (
              <button
                onClick={handleGetQuote}
                disabled={tab === 'upload' ? !file : !description.trim()}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
              >
                Get Instant Quote
              </button>
            ) : loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                <span className="ml-2 text-gray-600">Calculating...</span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Your Quote
                  </h2>
                  <p className="mt-1 text-gray-600">
                    Instant price and estimated delivery time
                  </p>
                </div>
                <div className="grid gap-4">
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500">Price</p>
                    <p className="text-2xl font-bold text-indigo-600">
                      ${(quote?.price || 0) / 100}
                    </p>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500">Estimated Delivery</p>
                    <p className="text-2xl font-bold text-indigo-600">
                      {quote?.eta} hours
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    // In a real app, this would navigate to checkout or job creation
                    alert('Proceeding to checkout...');
                  }}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors mt-4"
                >
                  Place Order
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function UploadTab({ file, onFileChange }: { file: File | null; onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        Upload your design file
      </label>
      <div className="mt-2 flex justify-center rounded-lg border-2 border-dashed border-gray-300 p-6 hover:border-indigo-500">
        {file ? (
          <div className="text-center">
            <UploadIcon className="h-12 w-12 text-indigo-500 mb-2" />
            <p className="font-medium">{file.name}</p>
            <p className="text-sm text-gray-500">Click to change</p>
          </div>
        ) : (
          <>
            <UploadIcon className="h-10 w-10 text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Drag & drop files here, or click to select</p>
            <p className="text-xs text-gray-400 mt-1">
              Supported formats: STL, OBJ, SVG, DXF, PDF, JPG, PNG
            </p>
          </>
        )}
        <input
          type="file"
          accept=".stl,.obj,.svg,.dxf,.pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={onFileChange}
        />
      </div>
      {file && (
        <div className="text-sm text-gray-500">
          {file.name} • {Math.round(file.size / 1024)} KB
        </div>
      )}
    </div>
  );
}

function DescribeTab({ description, onDescriptionChange }: { description: string; onDescriptionChange: (value: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Describe what you want to make
      </label>
      <div className="mt-2">
        <textarea
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-y"
          placeholder="Example: I need a custom phone stand for my iPhone 15 Pro made of black PLA..."
        />
      </div>
      <p className="mt-2 text-sm text-gray-500">
        Be as specific as possible about size, material, color, and any special requirements.
      </p>
    </div>
  );
}