import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/groomers/cities')
      .then(res => setCities(res.data))
      .catch(err => console.error('Failed to load cities:', err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (selectedCity) navigate(`/search?city=${encodeURIComponent(selectedCity)}`);
  };

  return (
    <div className="text-center mt-16">
      <h1 className="text-4xl font-bold text-indigo-700 mb-2">Find a Dog Groomer</h1>
      <p className="text-gray-500 mb-8">Book local groomers in your city</p>

      <form onSubmit={handleSearch} className="flex flex-col items-center gap-4">
        <select
          value={selectedCity}
          onChange={e => setSelectedCity(e.target.value)}
          required
          className="border border-gray-300 rounded px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">-- Select a city --</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 font-medium"
        >
          Search
        </button>
      </form>
    </div>
  );
}
