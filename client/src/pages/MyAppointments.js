import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function MyAppointments() {
  const { token } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = () => {
    axios.get('/api/appointments', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setAppointments(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    await axios.delete(`/api/appointments/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    fetchAppointments();
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">My Appointments</h2>
      {appointments.length === 0 ? (
        <div>
          <p className="text-gray-500 mb-4">You have no appointments booked yet.</p>
          <Link to="/" className="text-indigo-600 hover:underline">Find a groomer and book one now</Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {appointments.map(a => (
            <li key={a._id} className="border rounded-lg p-4 flex justify-between items-center shadow-sm">
              <div>
                <p className="font-semibold">{a.groomer?.name}</p>
                <p className="text-sm text-gray-500">{a.date} at {a.time}</p>
                <p className="text-sm text-gray-400">{a.groomer?.address}</p>
              </div>
              <button
                onClick={() => handleCancel(a._id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm font-medium"
              >
                Cancel
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
