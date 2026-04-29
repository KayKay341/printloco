'use client';

import { useState } from 'react';
import Link from 'next/link';
import UploadIcon from '@/app/components/UploadIcon';
import DescriptionIcon from '@/app/components/DescriptionIcon';
import { useRouter } from 'next/navigation';

export default function MakeRequest() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState<any>(null);
  const [file, setFile] = useState<File | null>(null);
  
  const [formData, setFormData] = useState({
    description: '',
    serviceCategory: 'DESIGN',
    expertiseLevel: 'INTERMEDIATE',
    complexity: 'STANDARD',
    urgency: 'STANDARD',
    revisions: '1',
    quantity: '1',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const getQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          fileUrl: file ? `/uploads/${file.name}` : undefined
        })
      });
      const data = await response.json();
      setQuote(data);
    } catch (error) {
      alert('Failed to get quote');
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = () => {
    if (quote?.job?.id) {
      router.push(`/order-confirmation/${quote.job.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create a Service Request</h1>
            <p className="mt-2 text-gray-600">Describe your project for an instant quote from our network.</p>
          </div>
          <Link href="/" className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            ← Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white shadow-sm rounded-xl p-6 border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <DescriptionIcon className="h-5 w-5 mr-2 text-indigo-500" />
                Step 1: Project Details
              </h2>
              <div className="space-y-4">
                <textarea
                  name="description"
                  rows={4}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  placeholder="Describe what you need help with in detail..."
                  value={formData.description}
                  onChange={handleInputChange}
                />
                
                <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-indigo-400 transition-colors cursor-pointer relative">
                  <div className="space-y-1 text-center">
                    <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                        <span>{file ? file.name : 'Upload reference files'}</span>
                        <input type="file" className="sr-only" onChange={handleFileChange} />
                      </label>
                      {!file && <p className="pl-1">or drag and drop</p>}
                    </div>
                    <p className="text-xs text-gray-500">PDF, DOCX, JPG, PNG up to 10MB</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white shadow-sm rounded-xl p-6 border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <DescriptionIcon className="h-5 w-5 mr-2 text-indigo-500" />
                Step 2: Service Configuration
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="1. Service Category" name="serviceCategory" value={formData.serviceCategory} onChange={handleInputChange}>
                  <option value="DESIGN">Graphic Design</option>
                  <option value="WRITING">Writing & Translation</option>
                  <option value="PROGRAMMING">Programming & Tech</option>
                  <option value="MARKETING">Digital Marketing</option>
                  <option value="VIDEO">Video & Animation</option>
                </FormField>

                <FormField label="2. Expertise Level" name="expertiseLevel" value={formData.expertiseLevel} onChange={handleInputChange}>
                  <option value="BEGINNER">Beginner (Cost-effective)</option>
                  <option value="INTERMEDIATE">Intermediate (Balanced)</option>
                  <option value="EXPERT">Expert (High Quality)</option>
                  <option value="PRO">Pro (Top 1% Talent)</option>
                </FormField>

                <FormField label="3. Complexity" name="complexity" value={formData.complexity} onChange={handleInputChange}>
                  <option value="SIMPLE">Simple (Minor task)</option>
                  <option value="STANDARD">Standard (Regular project)</option>
                  <option value="COMPLEX">Complex (Technical/Large)</option>
                  <option value="ENTERPRISE">Enterprise (Full scale)</option>
                </FormField>

                <FormField label="4. Delivery Urgency" name="urgency" value={formData.urgency} onChange={handleInputChange}>
                  <option value="BUDGET">Budget (No rush)</option>
                  <option value="STANDARD">Standard (Regular)</option>
                  <option value="FAST">Priority (Express delivery)</option>
                </FormField>

                <FormField label="5. Revisions" name="revisions" value={formData.revisions} onChange={handleInputChange} type="number" min="0" />

                <FormField label="6. Quantity" name="quantity" value={formData.quantity} onChange={handleInputChange} type="number" min="1" />
              </div>
            </section>
          </div>

          {/* Quote Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-xl rounded-xl p-6 border border-indigo-100 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Price Summary</h2>
              
              {!quote ? (
                <div className="space-y-6">
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="bg-indigo-50 rounded-full p-4 mb-4">
                      <DescriptionIcon className="h-8 w-8 text-indigo-500" />
                    </div>
                    <p className="text-sm text-gray-500 italic">Configure your request to see an instant price estimate.</p>
                  </div>
                  <button
                    onClick={getQuote}
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 disabled:opacity-50"
                  >
                    {loading ? 'Calculating...' : 'Get Instant Quote'}
                  </button>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="border-b border-gray-100 pb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Service Category</span>
                      <span className="font-medium">{formData.serviceCategory}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Expertise</span>
                      <span className="font-medium">{formData.expertiseLevel}</span>
                    </div>
                    <div className="flex justify-between items-center text-2xl font-black text-indigo-600 mt-4">
                      <span>Total Price</span>
                      <span>${(quote.job.price / 100).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-green-800 text-sm font-semibold flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      Estimate Ready
                    </p>
                    <p className="text-green-700 text-xs mt-1">Estimated delivery in {quote.job.estimatedDays} days.</p>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={placeOrder}
                      className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200"
                    >
                      Hire Freelancer
                    </button>
                    <button
                      onClick={() => setQuote(null)}
                      className="w-full text-gray-500 text-sm font-medium py-2 hover:text-gray-700 transition-colors"
                    >
                      Reset Configuration
                    </button>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-bold">Guaranteed by Freelance Network</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, name, value, onChange, children, type = 'select', ...props }: any) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
        {label}
      </label>
      {type === 'select' ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="block w-full rounded-lg border-gray-300 bg-gray-50 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm h-11 px-3"
        >
          {children}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="block w-full rounded-lg border-gray-300 bg-gray-50 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm h-11 px-4"
          {...props}
        />
      )}
    </div>
  );
}
