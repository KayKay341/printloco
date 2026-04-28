import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function JobQueue() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'assigned' | 'in_progress' | 'completed'>('all');

  // Simulate fetching jobs for the maker
  // In a real app, this would call the API with the maker's ID
  const fetchJobs = async () => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock data for assigned jobs to this maker
    setJobs([
      {
        id: '1',
        inputType: 'FILE',
        fileUrl: '/uploads/phone_stand.stl',
        description: null,
        requiredMachineType: '3D_PRINTER',
        status: 'ASSIGNED',
        price: 4500, // $45.00
        estimatedTime: 120, // 2 hours
        createdAt: new Date().toISOString(),
        customer: { name: 'Alex Customer' },
        assignedMachine: {
          id: 'mach_1',
          type: '3D_PRINTER',
          owner: { name: 'John Maker' }
        }
      },
      {
        id: '2',
        inputType: 'TEXT',
        fileUrl: null,
        description: 'I need a custom wooden sign for my business logo',
        requiredMachineType: 'LASER_CUTTER',
        status: 'IN_PROGRESS',
        price: 3200, // $32.00
        estimatedTime: 90, // 1.5 hours
        createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        customer: { name: 'Sam Customer' },
        assignedMachine: {
          id: 'mach_2',
          type: 'LASER_CUTTER',
          owner: { name: 'Sarah Creator' }
        }
      }
    ]);

    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, [filter]);

  const handleStatusUpdate = async (jobId: string, newStatus: string) => {
    // In a real app, this would call the API to update the job status
    alert(`Updating job ${jobId} to status: ${newStatus}`);
    // Refetch jobs
    fetchJobs();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              Job Queue
            </h1>
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
              ← Back to Dashboard
            </Link>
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
    return job.status === filter;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Job Queue
          </h1>
          <div className="flex space-x-3">
            <Link href="/" className="px-3 py-2 bg-gray-200 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-300">
              ← Dashboard
            </Link>
            <div className="relative">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-2 text-sm font-medium ${filter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-300 text-gray-700'} rounded-md hover:bg-gray-400`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('assigned')}
                className={`px-3 py-2 text-sm font-medium ${filter === 'assigned'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-300 text-gray-700'} rounded-md hover:bg-gray-400 ml-1`}
              >
                Assigned
              </button>
              <button
                onClick={() => setFilter('in_progress')}
                className={`px-3 py-2 text-sm font-medium ${filter === 'in_progress'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-300 text-gray-700'} rounded-md hover:bg-gray-400 ml-1`}
              >
                In Progress
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-3 py-2 text-sm font-medium ${filter === 'completed'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-300 text-gray-700'} rounded-md hover:bg-gray-400 ml-1`}
              >
                Completed
              </button>
            </div>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No jobs found. Jobs assigned to you will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job: any) => (
              <div key={job.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Job #{job.id.slice(0, 6)}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      For: {job.customer?.name}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {job.status === 'ASSIGNED' && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        Assigned
                      </span>
                    )}
                    {job.status === 'IN_PROGRESS' && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                        In Progress
                      </span>
                    )}
                    {job.status === 'COMPLETED' && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        Completed
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-gray-500">
                      <strong>Machine Type:</strong> {job.requiredMachineType.replace('_', ' ')}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      <strong>Price:</strong> ${(job.price / 100).toFixed(2)}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      <strong>Estimated Time:</strong> {job.estimatedTime} minutes
                    </p>
                  </div>
                  <div>
                    {job.description && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">
                          <strong>Description:</strong>
                        </p>
                        <p className="text-sm text-gray-700">{job.description}</p>
                      </div>
                    )}
                    {!job.description && job.fileUrl && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">
                          <strong>File:</strong>
                        </p>
                        <a href={job.fileUrl} className="text-sm text-indigo-600 underline" target="_blank">
                          View File
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {job.status !== 'COMPLETED' && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">
                      Update Status
                    </h3>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleStatusUpdate(job.id, 'IN_PROGRESS')}
                        disabled={job.status !== 'ASSIGNED'}
                        className={`flex-1 px-3 py-2 text-sm font-medium ${job.status !== 'ASSIGNED'
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-yellow-500 text-white hover:bg-yellow-600'} rounded-md`}
                      >
                        Start Work
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(job.id, 'COMPLETED')}
                        disabled={job.status !== 'IN_PROGRESS'}
                        className={`flex-1 px-3 py-2 text-sm font-medium ${job.status !== 'IN_PROGRESS'
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-green-500 text-white hover:bg-green-600'} rounded-md`}
                      >
                        Mark Complete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}