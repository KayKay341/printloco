import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function MachinesPage() {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [machineType, setMachineType] = useState('');
  const [capabilities, setCapabilities] = useState('');
  const [locationLat, setLocationLat] = useState('');
  const [locationLng, setLocationLng] = useState('');

  // Simulate fetching machines
  // In a real app, this would call the API
  const fetchMachines = async () => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock data
    setMachines([
      {
        id: '1',
        type: '3D_PRINTER',
        capabilities: { supportedFileTypes: ['STL', 'OBJ'], maxBuildVolume: '200x200x200mm' },
        locationLat: 40.7128,
        locationLng: -74.0060,
        availability: true,
        autoAccept: true,
        rating: 4.8,
        owner: { name: 'John Maker', rating: 4.8 }
      },
      {
        id: '2',
        type: 'LASER_CUTTER',
        capabilities: { supportedFileTypes: ['SVG', 'DXF'], maxArea: '300x300mm' },
        locationLat: 40.7589,
        locationLng: -73.9851,
        availability: true,
        autoAccept: false,
        rating: 4.5,
        owner: { name: 'Sarah Creator', rating: 4.5 }
      }
    ]);

    setLoading(false);
  };

  useEffect(() => {
    fetchMachines();
  }, []);

  const handleCreateMachine = async (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call the API to create a machine
    alert('Machine registered successfully!');
    setShowForm(false);
    // Reset form
    setMachineType('');
    setCapabilities('');
    setLocationLat('');
    setLocationLng('');
    // Refetch machines
    fetchMachines();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            My Machines
          </h1>
          <div className="flex space-x-3">
            <Link href="/" className="px-3 py-2 bg-gray-200 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-300">
              ← Dashboard
            </Link>
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
            >
              Register New Machine
            </button>
          </div>
        </div>

        {/* Machine Registration Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Register New Machine
            </h2>
            <form onSubmit={handleCreateMachine} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Machine Type
                </label>
                <select
                  value={machineType}
                  onChange={(e) => setMachineType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="">Select machine type</option>
                  <option value="3D_PRINTER">3D Printer</option>
                  <option value="CNC">CNC Machine</option>
                  <option value="LASER_CUTTER">Laser Cutter</option>
                  <option value="EMBROIDERY_MACHINE">Embroidery Machine</option>
                  <option value="VINYL_CUTTER">Vinyl Cutter</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capabilities (JSON format)
                </label>
                <textarea
                  value={capabilities}
                  onChange={(e) => setCapabilities(e.target.value)}
                  rows={4}
                  placeholder='{"supportedFileTypes": ["STL", "OBJ"], "maxBuildVolume": "200x200x200mm", "supportedMaterials": ["PLA", "ABS"]}'
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Example: {"supportedFileTypes": ["STL", "OBJ"], "maxBuildVolume": "200x200x200mm", "supportedMaterials": ["PLA", "ABS"]}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Latitude
                  </label>
                  <input
                    type="number"
                    value={locationLat}
                    onChange={(e) => setLocationLat(e.target.value)}
                    step="any"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Longitude
                  </label>
                  <input
                    type="number"
                    value={locationLng}
                    onChange={(e) => setLocationLng(e.target.value)}
                    step="any"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="autoAccept"
                    className="h-4 w-4 text-indigo-600"
                  />
                  <label htmlFor="autoAccept" className="ml-2 text-sm text-gray-700">
                    Auto-accept jobs
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
                >
                  Register Machine
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Machines List */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            My Machines ({machines.length})
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          ) : machines.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">
                You haven't registered any machines yet. Click "Register New Machine" to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {machines.map((machine: any) => (
                <div key={machine.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {machine.type.replace('_', ' ')}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600">
                        Owned by: {machine.owner?.name || 'Unknown'}
                      </p>
                    </div>
                    <div className="space-x-2">
                      {machine.availability ? (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          Available
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                          Unavailable
                        </span>
                      )}
                      {machine.autoAccept ? (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          Auto-accept
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                      <strong>Capabilities:</strong> {JSON.stringify(machine.capabilities)}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      <strong>Location:</strong> {machine.locationLat}, {machine.locationLng}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      <strong>Rating:</strong> {machine.rating || 'No ratings yet'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}