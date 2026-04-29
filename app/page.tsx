'use client';

import { useState } from 'react';
import Link from 'next/link';
import UploadIcon from '@/app/components/UploadIcon';
import DescriptionIcon from '@/app/components/DescriptionIcon';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-black text-indigo-600 tracking-tighter">Printloco</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/dashboard" className="text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors">Dashboard</Link>
              <Link href="/make-request" className="px-5 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold hover:bg-indigo-700 transition-all shadow-md hover:shadow-indigo-100">Post a Request</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main>
        <div className="relative overflow-hidden pt-16 pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-8">
              Get anything done by <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">top freelancers.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-12">
              From graphic design to custom software, connect with experts who bring your ideas to life instantly.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/make-request" className="w-full sm:w-auto px-10 py-4 bg-indigo-600 text-white rounded-xl text-lg font-bold hover:bg-indigo-700 transition-all shadow-xl hover:shadow-indigo-200">
                Start My Project
              </Link>
              <Link href="/dashboard" className="w-full sm:w-auto px-10 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all">
                View Dashboard
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-12 border-t border-gray-100">
              <div>
                <p className="text-3xl font-black text-gray-900">10k+</p>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Experts</p>
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900">24h</p>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Avg Delivery</p>
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900">99%</p>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900">Secure</p>
                <p className="text-sm text-gray-500 uppercase font-bold tracking-wider">Payments</p>
              </div>
            </div>
          </div>

          {/* Background Decorative Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-0 opacity-10 pointer-events-none">
            <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-400 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-purple-400 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>
        </div>

        {/* Categories Section */}
        <div className="bg-gray-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-black text-gray-900 mb-12 text-center">Popular Professional Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Graphic Design', desc: 'Logo, Branding, UI/UX', color: 'bg-pink-500' },
                { title: 'Programming', desc: 'Web, Mobile, Apps', color: 'bg-indigo-500' },
                { title: 'Writing', desc: 'Articles, Copy, Translation', color: 'bg-yellow-500' },
                { title: 'Digital Marketing', desc: 'SEO, Social, Ads', color: 'bg-green-500' },
                { title: 'Video Editing', desc: 'Animation, Production', color: 'bg-purple-500' },
                { title: 'Business', desc: 'Planning, Consulting', color: 'bg-blue-500' },
              ].map((cat) => (
                <Link href="/make-request" key={cat.title} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-24 h-24 ${cat.color} opacity-5 -mr-8 -mt-8 rounded-full group-hover:scale-150 transition-transform duration-500`}></div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                  <p className="text-gray-500">{cat.desc}</p>
                  <div className="mt-6 flex items-center text-sm font-bold text-indigo-600">
                    Get a quote <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 font-medium italic">© 2026 Printloco Freelance Network. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
