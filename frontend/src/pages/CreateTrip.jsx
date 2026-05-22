import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import MapView from '../components/MapView';

export default function CreateTrip() {
  const [form, setForm] = useState({ title: '', description: '', startDate: '', endDate: '' });
  const [destinations, setDestinations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const searchLocation = async () => {
    if (!searchQuery.trim()) return;
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=5`
      );
      setSearchResults(res.data);
    } catch {
      setError('Location search failed');
    }
  };

  const addDestination = (place) => {
    const dest = { name: place.display_name.split(',')[0], lat: parseFloat(place.lat), lng: parseFloat(place.lon) };
    if (!destinations.find(d => d.name === dest.name)) {
      setDestinations([...destinations, dest]);
    }
    setSearchResults([]);
    setSearchQuery('');
  };

  const removeDestination = (i) => {
    setDestinations(destinations.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (destinations.length === 0) { setError('Add at least one destination'); return; }
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/trips', { ...form, destinations }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate('/');
    } catch {
      setError('Failed to create trip');
    }
    setLoading(false);
  };

  return (
    <div className="create-trip-page">
      <Link to="/" className="back-link">← Back to Trips</Link>
      <div className="page-header">
        <h1>Plan a New Trip</h1>
        <p>Add destinations and visualize your route on the map</p>
      </div>

      {error && <div className="error-msg">{error}</div>}

      <div className="create-layout">
        <div>
          <div className="form-card" style={{ marginBottom: 24 }}>
            <h3>✈️ Trip Details</h3>
            <div className="form-group">
              <label>Trip Title</label>
              <input placeholder="e.g. South India Road Trip" value={form.title}
                onChange={e => setForm({...form, title: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea placeholder="What's this trip about?" value={form.description}
                onChange={e => setForm({...form, description: e.target.value})} />
            </div>
            <div className="date-row">
              <div className="form-group">
                <label>Start Date</label>
                <input type="date" value={form.startDate}
                  onChange={e => setForm({...form, startDate: e.target.value})} />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input type="date" value={form.endDate}
                  onChange={e => setForm({...form, endDate: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="form-card">
            <h3>📍 Add Destinations</h3>
            <div className="dest-search-row">
              <input placeholder="Search a city or place..." value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && searchLocation()} />
              <button className="btn-search" onClick={searchLocation}>Search</button>
            </div>

            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map((place, i) => (
                  <div key={i} className="search-result-item" onClick={() => addDestination(place)}>
                    📌 {place.display_name.split(',').slice(0, 2).join(',')}
                  </div>
                ))}
              </div>
            )}

            {destinations.length > 0 && (
              <div className="added-destinations">
                {destinations.map((d, i) => (
                  <div key={i} className="added-dest-item">
                    <span>📌 {d.name}</span>
                    <button className="btn-remove-dest" onClick={() => removeDestination(i)}>✕</button>
                  </div>
                ))}
              </div>
            )}

            <div className="form-actions">
              <Link to="/" className="btn-cancel">Cancel</Link>
              <button className="btn-primary-sm" onClick={handleSubmit} disabled={loading || !form.title}>
                {loading ? 'Saving...' : '🚀 Create Trip'}
              </button>
            </div>
          </div>
        </div>

        <div className="map-preview">
          <h3>🗺️ Route Preview</h3>
          <div className="map-preview-inner">
            <MapView destinations={destinations} height="380px" />
          </div>
          <p className="map-hint">
            {destinations.length === 0
              ? 'Add destinations to see them on the map'
              : `${destinations.length} destination(s) • Route shown in gold`}
          </p>
        </div>
      </div>
    </div>
  );
}