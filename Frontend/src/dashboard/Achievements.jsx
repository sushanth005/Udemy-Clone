import React from "react";

function Achievements({ achievements }) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold mb-4">Recent Achievements</h3>
      {(!achievements || achievements.length === 0) ? (
        <p className="text-gray-500">No achievements yet.</p>
      ) : (
        achievements.map((ach, idx) => (
          <div key={idx} className="bg-white shadow p-4 rounded-lg mb-2">
            <h4 className="font-semibold">{ach.title}</h4>
            <p className="text-sm text-gray-500">{ach.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Achievements;
