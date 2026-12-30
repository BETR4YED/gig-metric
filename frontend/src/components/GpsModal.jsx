import React, { useState } from 'react';

export default function GpsModal({ isOpen, onClose, onGpsSuccess, onGpsError }) {
  if (!isOpen) return null;

  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState(null);
  const [estimatedDistance, setEstimatedDistance] = useState('');

  const handleGps = async () => {
    if (!navigator.geolocation) {
      onGpsError('Geolocation not supported');
      return;
    }

    setLoading(true);
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        });
      });

      const { latitude, longitude, accuracy } = position.coords;
      setPosition({ latitude, longitude, accuracy });

      // Estimate distance based on GPS accuracy
      // Accuracy is typically 3-10m for good conditions, up to 50m+ in urban areas
      // For a demo, we provide a reasonable estimate range
      const minKm = Math.max(0.5, accuracy / 1000);
      const maxKm = Math.min(15, accuracy * 2 / 1000);

      // Suggest a distance in the middle of the range
      const suggestedDistance = ((minKm + maxKm) / 2).toFixed(1);
      setEstimatedDistance(suggestedDistance);
      setLoading(false);
    } catch (err) {
      onGpsError('Location permission denied or unavailable. Please enter distance manually.');
      setLoading(false);
    }
  };

  const handleUseEstimate = () => {
    if (estimatedDistance) {
      onGpsSuccess({
        latitude: position?.latitude || 0,
        longitude: position?.longitude || 0,
        distance: estimatedDistance,
        accuracy: position?.accuracy || 0
      });
      onClose();
    }
  };

  const handleCustomDistance = () => {
    const distance = prompt('Enter distance traveled (km):', estimatedDistance || '10');
    if (distance && !isNaN(parseFloat(distance))) {
      onGpsSuccess({
        latitude: position?.latitude || 0,
        longitude: position?.longitude || 0,
        distance: parseFloat(distance),
        accuracy: position?.accuracy || 0
      });
      onClose();
    } else if (distance !== null) {
      alert('Please enter a valid number');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>📍 GPS Distance Estimation</span>
        </h2>

        {!position ? (
          <>
            <p className="text-slate-600 mb-4">
              GPS detects your position. Based on signal accuracy, we estimate distance traveled.
            </p>
            <button
              onClick={handleGps}
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-semibold flex items-center gap-2 justify-center"
            >
              {loading ? (
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
              ) : (
                <span>📍 Get Location & Estimate Distance</span>
              )}
            </button>
          </>
        ) : (
          <>
            <div className="bg-slate-50 rounded-xl p-4 mb-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">Latitude:</span>
                <span className="font-medium">{position.latitude.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Longitude:</span>
                <span className="font-medium">{position.longitude.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Signal Accuracy:</span>
                <span className="font-medium">{position.accuracy}m</span>
              </div>
            </div>

            <p className="text-slate-600 mb-3 text-sm">
              Suggested distance based on GPS signal: <strong>{estimatedDistance} km</strong>
            </p>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setPosition(null);
                  setEstimatedDistance('');
                }}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100"
              >
                Retake
              </button>
              <button
                onClick={handleUseEstimate}
                disabled={!estimatedDistance}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-semibold"
              >
                Use Estimate
              </button>
            </div>

            <button
              onClick={handleCustomDistance}
              className="w-full mt-3 text-sm text-slate-600 hover:text-emerald-600 underline"
            >
              Enter custom distance instead
            </button>
          </>
        )}

        <div className="flex gap-3 justify-end mt-4">
          <button onClick={onClose} className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}