import MapView from './MapView';

export default function TripCard({ trip, onDelete }) {
  return (
    <div className="trip-card">
      <div className="trip-card-map">
        <MapView destinations={trip.destinations} height="200px" />
      </div>
      <div className="trip-card-body">
        <h3 className="trip-card-title">{trip.title}</h3>
        {trip.description && <p className="trip-card-desc">{trip.description}</p>}
        <div className="trip-card-meta">
          {trip.startDate && (
            <span className="meta-badge">📅 {trip.startDate}</span>
          )}
          {trip.endDate && (
            <span className="meta-badge">🏁 {trip.endDate}</span>
          )}
          <span className="meta-badge">📍 {trip.destinations.length} stops</span>
        </div>
        <div className="trip-destinations">
          {trip.destinations.map((d, i) => (
            <span key={i} className="dest-chip">📌 {d.name}</span>
          ))}
        </div>
        <div className="trip-card-footer">
          <button className="btn-delete" onClick={() => onDelete(trip._id)}>
            🗑 Delete Trip
          </button>
        </div>
      </div>
    </div>
  );
}