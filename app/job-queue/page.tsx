'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function JobQueue() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'assigned' | 'in_progress' | 'completed'>('all');

  const fetchJobs = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock data for service jobs
    setJobs([
      {
        id: 'job_1',
        inputType: 'FILE',
        fileUrl: '/uploads/logo_brief.pdf',
        description: 'Need a modern minimalist logo for a tech startup.',
        serviceCategory: 'DESIGN',
        status: 'ASSIGNED',
        price: 15000, // $150.00
        estimatedDays: 3,
        createdAt: new Date().toISOString(),
        customer: { name: 'Tech Solutions Inc.' },
        requirements: {
          expertiseLevel: 'INTERMEDIATE',
          revisions: 2
        }
      },
      {
        id: 'job_2',
        inputType: 'TEXT',
        fileUrl: null,
        description: 'Fix a React hydration error in my Next.js application.',
        serviceCategory: 'PROGRAMMING',
        status: 'IN_PROGRESS',
        price: 8500, // $85.00
        estimatedDays: 1,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        customer: { name: 'Solo Founder' },
        requirements: {
          expertiseLevel: 'EXPERT',
          revisions: 1
        }
      }
    ]);

    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, [filter]);

  const handleStatusUpdate = async (jobId: string, newStatus: string) => {
    alert(`Updating service delivery status for ${jobId} to: ${newStatus}`);
    fetchJobs();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Freelancer Job Queue</h1>
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">← Back to Dashboard</Link>
          </div>
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          </div>
        </div>
      </div>
    );
  }

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    if (filter === 'assigned') return job.status === 'ASSIGNED';
    if (filter === 'in_progress') return job.status === 'IN_PROGRESS';
    if (filter === 'completed') return job.status === 'COMPLETED';
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Service Delivery Queue</h1>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <button onClick={() => setFilter('all')} className={`px-3 py-1.5 text-xs font-medium rounded-full ${filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border'}`}>All</button>
            <button onClick={() => setFilter('assigned')} className={`px-3 py-1.5 text-xs font-medium rounded-full ${filter === 'assigned' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border'}`}>Pending</button>
            <button onClick={() => setFilter('in_progress')} className={`px-3 py-1.5 text-xs font-medium rounded-full ${filter === 'in_progress' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border'}`}>Active</button>
            <button onClick={() => setFilter('completed')} className={`px-3 py-1.5 text-xs font-medium rounded-full ${filter === 'completed' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border'}`}>Done</button>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500">No projects found in this category.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredJobs.map((job: any) => (
              <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider rounded">
                          {job.serviceCategory}
                        </span>
                        <h2 className="text-lg font-bold text-gray-900">Project #{job.id.split('_')[1]}</h2>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">Client: {job.customer?.name}</p>
                    </div>
                    <StatusBadge status={job.status} />
                  </div>

                  <p className="text-sm text-gray-700 mb-6 line-clamp-2">{job.description}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-b border-gray-50 mb-6">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Earnings</p>
                      <p className="text-sm font-semibold text-gray-900">${(job.price / 100).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Timeline</p>
                      <p className="text-sm font-semibold text-gray-900">{job.estimatedDays} Days</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Expertise</p>
                      <p className="text-sm font-semibold text-gray-900">{job.requirements?.expertiseLevel}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Revisions</p>
                      <p className="text-sm font-semibold text-gray-900">{job.requirements?.revisions}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    {job.fileUrl && (
                      <a href={job.fileUrl} className="text-xs font-medium text-indigo-600 hover:text-indigo-500 flex items-center">
                        <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </svg>
                        Download Assets
                      </a>
                    )}
                    <div className="flex space-x-3">
                      {job.status === 'ASSIGNED' && (
                        <button onClick={() => handleStatusUpdate(job.id, 'IN_PROGRESS')} className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors">
                          Accept & Start
                        </button>
                      )}
                      {job.status === 'IN_PROGRESS' && (
                        <button onClick={() => handleStatusUpdate(job.id, 'COMPLETED')} className="px-4 py-2 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700 transition-colors">
                          Deliver Work
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    ASSIGNED: 'bg-blue-50 text-blue-700',
    IN_PROGRESS: 'bg-yellow-50 text-yellow-700',
    COMPLETED: 'bg-green-50 text-green-700',
  }[status] || 'bg-gray-50 text-gray-700';

  return (
    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${styles}`}>
      {status.replace('_', ' ')}
    </span>
  );
}
