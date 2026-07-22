import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Book() {
  const { groomerId } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [slots, setSlots] = useState([]);
  const [groomer, setGroomer] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`/api/groomers?city=`).then(() => {}); // warm-up
    axios.get(`/api/groomers/${groomerId}/slots`).then(res => setSlots(res.data));
    // Get groomer name from the slots response or a separate call
    axios.get(`/api/groomers`).then(res => {
      const found = res.data.find(g => g._id === groomerId);
      if (found) setGroomer(found);
    });
  }, [groomerId]);

  const dates = [...new Set(slots.map(s => s.date))].sort();
  const timesForDate = slots.filter(s => s.date === selectedDate);

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/appointments', { groomerId, slotId: selectedSlot }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate('/my-appointments');
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
      } else {
        setMessage(err.response?.data?.message || 'Booking failed');
      }
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">
        Book with {groomer?.name || 'Groomer'}
      </h2>

      {slots.length === 0 ? (
        <p className="text-gray-500">No available slots.</p>
      ) : (
        <form onSubmit={handleBook} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select a date</label>
            <select
              value={selectedDate}
              onChange={e => { setSelectedDate(e.target.value); setSelectedSlot(''); }}
              required
              className="border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">-- Choose a date --</option>
              {dates.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          {selectedDate && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select a time</label>
              <select
                value={selectedSlot}
                onChange={e => setSelectedSlot(e.target.value)}
                required
                className="border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="">-- Choose a time --</option>
                {timesForDate.map(s => (
                  <option key={s._id} value={s._id}>{s.time}</option>
                ))}
              </select>
            </div>
          )}

          {message && <p className="text-red-500 text-sm">{message}</p>}

          <button
            type="submit"
            className="bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 font-medium"
          >
            Book Appointment
          </button>
        </form>
      )}
    </div>
  );
}
