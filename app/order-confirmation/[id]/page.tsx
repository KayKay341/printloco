'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function OrderConfirmation({ params }: { params: { id: string } }) {
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/jobs?id=${params.id}`);
        const data = await response.json();
        setJob(data.job);
      } catch (error) {
        console.error('Error fetching job:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg font-semibold">Job not found</p>
          <Link href="/make-request" className="mt-4 text-indigo-600 hover:underline inline-block">
            Go back to make a request
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Order Confirmed</h1>
          <Link href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            ← Dashboard
          </Link>
        </div>

        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
          <div className="bg-indigo-600 px-8 py-6 text-white text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-white/20 mb-4">
              <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold">Thank you for your order!</h2>
            <p className="mt-2 text-indigo-100 opacity-90">Order ID: {job.id.slice(0, 8).toUpperCase()}</p>
          </div>

          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2">Part Configuration</h3>
                <dl className="grid grid-cols-2 gap-y-2 text-sm">
                  <dt className="text-gray-500">Machine</dt>
                  <dd className="text-gray-900 font-medium">{job.requiredMachineType.replace('_', ' ')}</dd>
                  
                  <dt className="text-gray-500">Quantity</dt>
                  <dd className="text-gray-900 font-medium">x{job.configuration?.quantity || 1}</dd>
                  
                  <dt className="text-gray-500">Material</dt>
                  <dd className="text-gray-900 font-medium">{job.configuration?.specificMaterial || 'Standard'}</dd>
                  
                  <dt className="text-gray-500">Color</dt>
                  <dd className="text-gray-900 font-medium">{job.configuration?.color || 'Black'}</dd>
                  
                  <dt className="text-gray-500">Quality</dt>
                  <dd className="text-gray-900 font-medium">{job.configuration?.quality || 'Standard'}</dd>
                </dl>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-900 border-b pb-2">Production Info</h3>
                <dl className="grid grid-cols-2 gap-y-2 text-sm">
                  <dt className="text-gray-500">Estimated Time</dt>
                  <dd className="text-gray-900 font-medium">{job.estimatedTime} minutes</dd>
                  
                  <dt className="text-gray-500">Assigned Maker</dt>
                  <dd className="text-gray-900 font-medium">{job.assignedMachine?.owner?.name || 'Searching...'}</dd>
                  
                  <dt className="text-gray-500">Status</dt>
                  <dd className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 self-start">
                    {job.status}
                  </dd>
                </dl>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <div className="flex justify-between items-center text-xl font-bold text-gray-900">
                <span>Amount Paid</span>
                <span className="text-indigo-600">${(job.price / 100).toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center uppercase tracking-widest">Transaction secured via Printloco Escrow</p>
            </div>

            <div className="pt-4">
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Next Steps</h3>
              <ul className="space-y-3">
                {[
                  'Maker reviews your specifications and files.',
                  'Production begins once machine is ready.',
                  'Track real-time progress in your dashboard.',
                  'Review the part upon completion to release payment.'
                ].map((step, i) => (
                  <li key={i} className="flex items-start text-sm text-gray-600">
                    <span className="flex-shrink-0 h-5 w-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold mr-3 mt-0.5">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center pt-6">
              <Link
                href="/dashboard"
                className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
