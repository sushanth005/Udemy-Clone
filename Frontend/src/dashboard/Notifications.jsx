import React from "react";

function Notifications({ notifications }) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold mb-4">Notifications</h3>
      {(!notifications || notifications.length === 0) ? (
        <p className="text-gray-500">No notifications yet.</p>
      ) : (
        notifications.map((note, idx) => (
          <div key={idx} className="bg-white shadow p-4 rounded-lg mb-2">
            <h4 className="font-semibold">{note.title}</h4>
            <p className="text-sm text-gray-500">{note.time}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;
