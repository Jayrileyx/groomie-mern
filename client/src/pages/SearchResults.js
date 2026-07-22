import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const city = searchParams.get('city');
  const [groomers, setGroomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`/api/groomers?city=${encodeURIComponent(city)}`)
      .then(res => setGroomers(res.data))
      .finally(() => setLoading(false));
  }, [city]);

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">Groomers in {city}</h2>
      {groomers.length === 0 ? (
        <p className="text-gray-500">No groomers found in "{city}".</p>
      ) : (
        <div className="grid gap-4">
          {groomers.map(g => (
            <div key={g._id} className="border rounded-lg p-4 flex justify-between items-center shadow-sm">
              <div>
                <h3 className="text-lg font-semibold">{g.name}</h3>
                <p className="text-sm text-gray-500">{g.address} &mdash; {g.phone}</p>
                <p className="text-sm text-yellow-500">★ {g.rating}</p>
              </div>
              <Link
                to={`/book/${g._id}`}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 text-sm font-medium"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      )}
      <Link to="/" className="inline-block mt-6 text-indigo-600 hover:underline text-sm">← Back to search</Link>
    </div>
  );
}
