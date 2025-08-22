import React, { useState, useEffect } from 'react';
import { MapPin, Camera, Clock, Building2, CheckCircle, XCircle } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

interface School {
  id: string;
  name: string;
  address: string;
  category: string;
}

const MarkAttendance: React.FC = () => {
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [attendanceType, setAttendanceType] = useState<'punch-in' | 'punch-out'>('punch-in');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location, setLocation] = useState<{ latitude: number; longitude: number; address: string } | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  const [schools] = useState<School[]>([
    { id: '1', name: 'ABC School', address: '123 Main St, City', category: 'Primary' },
    { id: '2', name: 'XYZ Academy', address: '456 Oak Ave, Town', category: 'Secondary' },
    { id: '3', name: 'DEF Institute', address: '789 Pine Rd, Village', category: 'Higher Secondary' },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ latitude, longitude, address: 'Getting address...' });
          
          // Reverse geocoding would go here
          // For now, using mock address
          setTimeout(() => {
            setLocation({ latitude, longitude, address: '123 Main Street, City, State' });
          }, 1000);
        },
        (error) => {
          console.error('Error getting location:', error);
          toast.error('Unable to get location. Please enable location services.');
        }
      );
    }
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          setPhoto(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedSchool) {
      toast.error('Please select a school');
      return;
    }

    if (!location) {
      toast.error('Please enable location services');
      return;
    }

    setIsLoading(true);

    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success(`${attendanceType === 'punch-in' ? 'Punch-in' : 'Punch-out'} successful!`);
      
      // Reset form
      setNotes('');
      setPhoto(null);
      
      if (attendanceType === 'punch-in') {
        setAttendanceType('punch-out');
      }
    } catch (error) {
      toast.error('Failed to mark attendance. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhotoCapture = () => {
    // This would integrate with device camera
    // For web, we'll use file upload instead
    document.getElementById('photo-upload')?.click();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mark Attendance</h1>
          <p className="text-gray-600">Record your daily attendance at schools</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Current Time</p>
          <p className="text-xl font-mono font-bold text-primary-600">
            {currentTime.toLocaleTimeString()}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* School Selection */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Building2 className="w-5 h-5 text-primary-500 mr-2" />
            Select School
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {schools.map((school) => (
              <div
                key={school.id}
                onClick={() => setSelectedSchool(school)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedSchool?.id === school.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h4 className="font-semibold text-gray-800 mb-1">{school.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{school.category}</p>
                <p className="text-xs text-gray-500 flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {school.address}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance Type */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Clock className="w-5 h-5 text-primary-500 mr-2" />
            Attendance Type
          </h3>
          
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setAttendanceType('punch-in')}
              className={`flex items-center space-x-2 px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                attendanceType === 'punch-in'
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <CheckCircle className="w-5 h-5" />
              <span>Punch In</span>
            </button>
            
            <button
              type="button"
              onClick={() => setAttendanceType('punch-out')}
              className={`flex items-center space-x-2 px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                attendanceType === 'punch-out'
                  ? 'border-red-500 bg-red-50 text-red-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <XCircle className="w-5 h-5" />
              <span>Punch Out</span>
            </button>
          </div>
        </div>

        {/* Location */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <MapPin className="w-5 h-5 text-primary-500 mr-2" />
            Current Location
          </h3>
          
          {location ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2 text-green-700">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Location captured successfully</span>
              </div>
              <p className="text-sm text-green-600 mt-2">{location.address}</p>
              <p className="text-xs text-green-500 mt-1">
                Coordinates: {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
              </p>
            </div>
          ) : (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center space-x-2 text-yellow-700">
                <Clock className="w-5 h-5" />
                <span className="font-medium">Getting location...</span>
              </div>
              <p className="text-sm text-yellow-600 mt-2">Please enable location services</p>
            </div>
          )}
        </div>

        {/* Photo Upload */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Camera className="w-5 h-5 text-primary-500 mr-2" />
            Photo Evidence
          </h3>
          
          {photo ? (
            <div className="space-y-4">
              <img
                src={photo}
                alt="Attendance photo"
                className="w-full max-w-md h-64 object-cover rounded-lg border border-gray-200"
              />
              <button
                type="button"
                onClick={() => setPhoto(null)}
                className="btn-outline text-sm"
              >
                Remove Photo
              </button>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer"
            >
              <input {...getInputProps()} />
              <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">
                <span className="font-medium text-primary-600">Click to upload</span> or drag and drop
              </p>
              <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Additional Notes</h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="input-field"
            placeholder="Add any additional notes or observations..."
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading || !selectedSchool || !location}
            className="btn-primary px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              `${attendanceType === 'punch-in' ? 'Punch In' : 'Punch Out'} at ${selectedSchool?.name || 'School'}`
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MarkAttendance;
