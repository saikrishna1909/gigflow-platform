// const Gigs = () => {
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold">All Gigs</h1>
//       <p className="mt-2 text-gray-600">
//         Gig listing will be implemented next.
//       </p>
//     </div>
//   );
// };

// export default Gigs;

import { useEffect, useState } from "react";
import api from "../api/axios";

const Gigs = () => {
  const [gigs, setGigs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchGigs = async () => {
    try {
      const res = await api.get(`/gigs?search=${search}`);
      setGigs(res.data);
    } catch (err) {
      console.error("Failed to fetch gigs", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGigs();
  }, [search]);

  if (loading) return <p className="p-6">Loading gigs...</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Open Gigs</h1>

      <input
        type="text"
        placeholder="Search by title..."
        className="w-full mb-6 p-2 border rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {gigs.length === 0 ? (
        <p>No gigs found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gigs.map((gig) => (
            <div
              key={gig._id}
              className="border p-4 rounded shadow-sm"
            >
              <h2 className="text-xl font-semibold">{gig.title}</h2>
              <p className="text-gray-600 mt-1">
                {gig.description}
              </p>
              <p className="mt-2 font-bold">₹{gig.budget}</p>
              <p className="text-sm text-gray-500 mt-1">
                Status: {gig.status}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gigs;
