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
    machineType: '3D_PRINTER',
    materialCategory: 'PLA',
    specificMaterial: 'Standard PLA',
    color: 'Black',
    quality: 'STANDARD',
    infill: 'STANDARD',
    strength: 'VISUAL',
    surface: 'NONE',
    quantity: '1',
    sizeCategory: 'MEDIUM',
    speed: 'STANDARD'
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
          fileUrl: file ? `/uploads/${file.name}` : undefined // Mock file URL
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
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create a Request</h1>
            <p className="mt-2 text-gray-600">Configure your part specifications for an instant quote.</p>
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
                <UploadIcon className="h-5 w-5 mr-2 text-indigo-500" />
                Step 1: Upload or Describe
              </h2>
              <div className="space-y-4">
                <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-indigo-400 transition-colors cursor-pointer relative">
                  <div className="space-y-1 text-center">
                    <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
                        <span>{file ? file.name : 'Upload a file'}</span>
                        <input type="file" className="sr-only" onChange={handleFileChange} />
                      </label>
                      {!file && <p className="pl-1">or drag and drop</p>}
                    </div>
                    <p className="text-xs text-gray-500">STL, OBJ, SVG up to 10MB</p>
                  </div>
                </div>
                <textarea
                  name="description"
                  rows={3}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  placeholder="Or describe what you need made in detail..."
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>
            </section>

            <section className="bg-white shadow-sm rounded-xl p-6 border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                <DescriptionIcon className="h-5 w-5 mr-2 text-indigo-500" />
                Step 2: Configuration
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="1. Machine Type" name="machineType" value={formData.machineType} onChange={handleInputChange}>
                  <option value="3D_PRINTER">3D Printer (FDM/SLA)</option>
                  <option value="LASER_CUTTER">Laser Cutter / Engraver</option>
                  <option value="CNC">CNC Router / Mill</option>
                  <option value="EMBROIDERY_MACHINE">Embroidery</option>
                  <option value="VINYL_CUTTER">Vinyl Cutter</option>
                </FormField>

                <FormField label="2. Material Category" name="materialCategory" value={formData.materialCategory} onChange={handleInputChange}>
                  <option value="PLA">Plastic (PLA/ABS/PETG)</option>
                  <option value="WOOD">Wood (Plywood/MDF/Hardwood)</option>
                  <option value="METAL">Metal (Aluminum/Steel)</option>
                  <option value="FABRIC">Fabric / Textile</option>
                  <option value="VINYL">Vinyl / Adhesive</option>
                </FormField>

                <FormField label="3. Specific Material" name="specificMaterial" value={formData.specificMaterial} onChange={handleInputChange}>
                  <option value="Standard PLA">Standard PLA</option>
                  <option value="Tough ABS">Tough ABS</option>
                  <option value="Clear Resin">Clear Resin</option>
                  <option value="Birch Plywood">Birch Plywood</option>
                  <option value="6061 Aluminum">6061 Aluminum</option>
                </FormField>

                <FormField label="4. Part Color" name="color" value={formData.color} onChange={handleInputChange}>
                  <option value="Black">Jet Black</option>
                  <option value="White">Snow White</option>
                  <option value="Grey">Space Grey</option>
                  <option value="Red">Racing Red</option>
                  <option value="Blue">Royal Blue</option>
                  <option value="Natural">Natural / Raw</option>
                </FormField>

                <FormField label="5. Quality / Resolution" name="quality" value={formData.quality} onChange={handleInputChange}>
                  <option value="DRAFT">Draft (Fast & Functional)</option>
                  <option value="STANDARD">Standard (Balanced)</option>
                  <option value="HIGH">High (Detailed Finish)</option>
                  <option value="ULTRA">Ultra (Production Grade)</option>
                </FormField>

                <FormField label="6. Internal Density (Infill)" name="infill" value={formData.infill} onChange={handleInputChange}>
                  <option value="HOLLOW">Hollow (Shell only)</option>
                  <option value="LIGHT">Light (15%)</option>
                  <option value="STANDARD">Standard (30%)</option>
                  <option value="DENSE">Dense (60%)</option>
                  <option value="SOLID">Solid (100%)</option>
                </FormField>

                <FormField label="7. Functional Strength" name="strength" value={formData.strength} onChange={handleInputChange}>
                  <option value="VISUAL">Visual Model Only</option>
                  <option value="LIGHT_USE">Light Utility</option>
                  <option value="STRUCTURAL">Structural Part</option>
                  <option value="INDUSTRIAL">Heavy Duty Industrial</option>
                </FormField>

                <FormField label="8. Surface Treatment" name="surface" value={formData.surface} onChange={handleInputChange}>
                  <option value="NONE">None (Raw/As-is)</option>
                  <option value="BASIC">Basic Sanding/Cleaning</option>
                  <option value="POLISHED">High Gloss Polishing</option>
                  <option value="COATED">UV/Clear Coating</option>
                </FormField>

                <FormField label="9. Quantity" name="quantity" value={formData.quantity} onChange={handleInputChange} type="number" min="1" />

                <FormField label="10. Size Estimation" name="sizeCategory" value={formData.sizeCategory} onChange={handleInputChange}>
                  <option value="SMALL">Small (fits in palm)</option>
                  <option value="MEDIUM">Medium (fits in shoebox)</option>
                  <option value="LARGE">Large (fits in microwave)</option>
                  <option value="OVERSIZE">Oversize (Special handling)</option>
                </FormField>

                <FormField label="11. Lead Time / Priority" name="speed" value={formData.speed} onChange={handleInputChange}>
                  <option value="BUDGET">Budget (Slowest/Cheapest)</option>
                  <option value="STANDARD">Standard (Reliable)</option>
                  <option value="FAST">Priority (Express Build)</option>
                </FormField>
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
                    <p className="text-sm text-gray-500 italic">Configure your part to see an instant price estimate.</p>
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
                      <span className="text-gray-600">Unit Price</span>
                      <span className="font-medium">${((quote.job.price / parseInt(formData.quantity)) / 100).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Quantity</span>
                      <span className="font-medium">x{formData.quantity}</span>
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
                    <p className="text-green-700 text-xs mt-1">Ready for production in ~{Math.ceil(quote.job.estimatedTime / 60)} hours.</p>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={placeOrder}
                      className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200"
                    >
                      Place Order
                    </button>
                    <button
                      onClick={() => setQuote(null)}
                      className="w-full text-gray-500 text-sm font-medium py-2 hover:text-gray-700 transition-colors"
                    >
                      Reset Configuration
                    </button>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-bold">Guaranteed by Printloco Network</p>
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
          className="block w-full rounded-lg border-gray-300 bg-gray-50 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm h-11"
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
