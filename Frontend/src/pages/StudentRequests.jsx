import React, { useEffect, useState } from "react";
import axios from "axios";

export default function StudentRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/mentorship/student/requests", {
          withCredentials: true,
        });
        setRequests(res.data || []);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load requests.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="text-lg">Loading your requests...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="bg-white shadow p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">My mentorship requests</h2>
      {requests.length === 0 ? (
        <p className="text-gray-600">No requests yet. Browse mentors and send a request.</p>
      ) : (
        <div className="space-y-3">
          {requests.map((r) => (
            <div key={r._id} className="border rounded p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">
                  {r.mentor?.firstName} {r.mentor?.lastName}
                </div>
                <div className="text-sm text-gray-600">{r.mentor?.email}</div>
                <div className="text-sm text-gray-600 mt-1">Status: {r.status}</div>
              </div>
              <div className="text-xs text-gray-500">
                {new Date(r.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

