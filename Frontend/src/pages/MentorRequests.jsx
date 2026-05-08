import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MentorRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const load = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/mentorship/mentor/requests", {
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

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (requestId, status) => {
    setUpdatingId(requestId);
    try {
      await axios.patch(
        `http://localhost:5000/api/mentorship/mentor/requests/${requestId}`,
        { status },
        { withCredentials: true }
      );
      await load();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update request");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <div className="text-lg">Loading mentorship requests...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="bg-white shadow p-6 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Mentorship requests</h2>
      {requests.length === 0 ? (
        <p className="text-gray-600">No incoming requests yet.</p>
      ) : (
        <div className="space-y-3">
          {requests.map((r) => (
            <div key={r._id} className="border rounded p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold">
                    {r.student?.firstName} {r.student?.lastName}
                  </div>
                  <div className="text-sm text-gray-600">{r.student?.email}</div>
                  <div className="text-sm text-gray-600 mt-1">Status: {r.status}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateStatus(r._id, "ACCEPTED")}
                    disabled={updatingId === r._id || r.status !== "PENDING"}
                    className="bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 disabled:bg-gray-300"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(r._id, "REJECTED")}
                    disabled={updatingId === r._id || r.status !== "PENDING"}
                    className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700 disabled:bg-gray-300"
                  >
                    Reject
                  </button>
                </div>
              </div>
              {r.message && <div className="mt-3 text-sm text-gray-700">Message: {r.message}</div>}
              <div className="mt-2 text-xs text-gray-500">{new Date(r.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

