import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import TripCard from '../components/TripCard';

export default function Dashboard() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/trips', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => { setTrips(res.data); setLoading(false); });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this trip?')) return;
    await axios.delete(`http://localhost:5000/api/trips/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTrips(trips.filter(t => t._id !== id));
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>My <span>Trips</span></h1>
          <p>Manage and visualize your travel itineraries</p>
        </div>
        <Link to="/create" className="btn-new-trip">+ New Trip</Link>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /> Loading trips...</div>
      ) : trips.length === 0 ? (
        <div className="trips-grid">
          <div className="empty-state">
            <span className="empty-icon">🧳</span>
            <h3>No trips yet</h3>
            <p>Create your first trip to get started!</p>
          </div>
        </div>
      ) : (
        <div className="trips-grid">
          {trips.map(trip => (
            <TripCard key={trip._id} trip={trip} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}