import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

export default function Mentors() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sendingTo, setSendingTo] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/mentorship/mentors", {
          withCredentials: true,
        });
        setMentors(res.data || []);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load mentors.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return mentors;
    return mentors.filter((m) => {
      const name = `${m.firstName || ""} ${m.lastName || ""}`.toLowerCase();
      const skills = (m.skills || []).join(" ").toLowerCase();
      return name.includes(q) || skills.includes(q) || (m.bio || "").toLowerCase().includes(q);
    });
  }, [mentors, search]);

  const requestMentor = async (mentorId) => {
    setSendingTo(mentorId);
    try {
      await axios.post(
        "http://localhost:5000/api/mentorship/request",
        { mentorId },
        { withCredentials: true }
      );
      alert("Mentorship request sent!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send request");
    } finally {
      setSendingTo(null);
    }
  };

  if (loading) return <div className="text-lg">Loading mentors...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <div className="space-y-4">
      <div className="bg-white shadow p-6 rounded-lg">
        <h2 className="text-xl font-bold mb-2">Browse mentors</h2>
        <p className="text-gray-600">Connect with mentors by sending a mentorship request.</p>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, skill, or bio"
          className="mt-4 w-full border rounded-md px-3 py-2"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white shadow p-6 rounded-lg text-gray-600">No mentors found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <div key={m._id} className="bg-white shadow p-6 rounded-lg">
              <div className="flex items-center gap-3">
                {m.profileImageUrl ? (
                  <img
                    src={m.profileImageUrl}
                    alt={`${m.firstName} ${m.lastName}`}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200" />
                )}
                <div className="flex-1">
                  <div className="font-bold">
                    {m.firstName} {m.lastName}
                  </div>
                  <div className="text-sm text-gray-600">{m.email}</div>
                </div>
                <button
                  onClick={() => requestMentor(m._id)}
                  disabled={sendingTo === m._id}
                  className="bg-purple-600 text-white px-3 py-2 rounded hover:bg-purple-700 disabled:bg-gray-400"
                >
                  {sendingTo === m._id ? "Sending..." : "Request"}
                </button>
              </div>
              {m.bio && <p className="mt-3 text-gray-700 text-sm">{m.bio}</p>}
              {(m.skills || []).length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.skills.slice(0, 8).map((s) => (
                    <span key={s} className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

