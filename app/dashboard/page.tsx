import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Welcome to your Printloco dashboard
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Customer Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Customer Actions
            </h2>
            <div className="space-y-4">
              <Link
                href="/make-request"
                className="flex w-items-center justify-between px-4 py-3 bg-indigo-50 rounded-lg hover:bg-indigo-100"
              >
                <span className="text-indigo-600 font-medium">
                  Make a New Request
                </span>
                <svg className="h-5 w-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18h6m-9-3h12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link
                href="/my-orders"
                className="flex w-items-center justify-between px-4 py-3 bg-indigo-50 rounded-lg hover:bg-indigo-100"
              >
                <span className="text-indigo-600 font-medium">
                  My Orders
                </span>
                <svg className="h-5 w-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18h6m-9-3h12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Maker Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Maker Actions
            </h2>
            <div className="space-y-4">
              <Link
                href="/machines"
                className="flex w-items-center justify-between px-4 py-3 bg-indigo-50 rounded-lg hover:bg-indigo-100"
              >
                <span className="text-indigo-600 font-medium">
                  Manage Machines
                </span>
                <svg className="h-5 w-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18h6m-9-3h12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link
                href="/job-queue"
                className="flex w-items-center justify-between px-4 py-3 bg-indigo-50 rounded-lg hover:bg-indigo-100"
              >
                <span className="text-indigo-600 font-medium">
                  Job Queue
                </span>
                <svg className="h-5 w-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18h6m-9-3h12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}