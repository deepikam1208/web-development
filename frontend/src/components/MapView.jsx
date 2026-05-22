import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function MapView({ destinations, height = '100%' }) {
  const validDests = destinations.filter(d => d.lat && d.lng);
  const center = validDests.length > 0
    ? [validDests[0].lat, validDests[0].lng]
    : [20.5937, 78.9629]; // India center

  const positions = validDests.map(d => [d.lat, d.lng]);

  return (
    <MapContainer
      center={center}
      zoom={validDests.length > 0 ? 6 : 4}
      style={{ height, width: '100%' }}
      key={JSON.stringify(center)}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {validDests.map((dest, i) => (
        <Marker key={i} position={[dest.lat, dest.lng]}>
          <Popup>{dest.name}</Popup>
        </Marker>
      ))}
      {positions.length > 1 && (
        <Polyline positions={positions} color="#e8b86d" weight={3} dashArray="8,6" />
      )}
    </MapContainer>
  );
}