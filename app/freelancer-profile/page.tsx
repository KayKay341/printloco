'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function FreelancerProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    bio: '',
    skills: '',
    baseRate: '',
    availability: true
  });

  const fetchProfile = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock data for freelancer profile
    const mockProfile = {
      id: 'prof_1',
      bio: 'Experienced full-stack developer with 5+ years in React and Node.js.',
      skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Prisma'],
      baseRate: 5000, // $50.00
      availability: true,
      rating: 4.9,
      user: { name: 'John Freelancer' }
    };
    
    setProfile(mockProfile);
    setFormData({
      bio: mockProfile.bio,
      skills: mockProfile.skills.join(', '),
      baseRate: (mockProfile.baseRate / 100).toString(),
      availability: mockProfile.availability
    });
    setLoading(false);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    alert('Profile updated successfully!');
    setIsEditing(false);
    fetchProfile();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">My Freelancer Profile</h1>
          <div className="flex space-x-3">
            <Link href="/" className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              ← Dashboard
            </Link>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-all shadow-md"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {isEditing ? (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <form onSubmit={handleUpdateProfile} className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Professional Bio</label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Tell clients about your expertise..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Skills (comma separated)</label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="e.g. Logo Design, Copywriting, React"
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Base Rate ($/hr)</label>
                  <input
                    type="number"
                    value={formData.baseRate}
                    onChange={(e) => setFormData({ ...formData, baseRate: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div className="flex items-end pb-3">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.availability}
                      onChange={(e) => setFormData({ ...formData, availability: e.target.checked })}
                      className="h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                    />
                    <span className="ml-3 text-sm font-medium text-gray-700">Available for new jobs</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-100"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="h-20 w-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl font-black">
                  {profile.user.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{profile.user.name}</h2>
                  <div className="flex items-center mt-1">
                    <span className="text-yellow-400 mr-1">★</span>
                    <span className="text-sm font-bold text-gray-700">{profile.rating}</span>
                    <span className="mx-2 text-gray-300">|</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${profile.availability ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {profile.availability ? 'Available' : 'Busy'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">About Me</h3>
                    <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill: string) => (
                        <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm font-medium rounded-lg border border-gray-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 h-fit">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Pricing</h3>
                  <div className="flex items-baseline mb-1">
                    <span className="text-3xl font-black text-indigo-600">${(profile.baseRate / 100).toFixed(2)}</span>
                    <span className="ml-1 text-gray-500 text-sm">/hr</span>
                  </div>
                  <p className="text-xs text-gray-400">Starting base rate</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
