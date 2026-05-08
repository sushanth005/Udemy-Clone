import React from "react";

function Stats({ stats }) {
  return (
    <div className="grid grid-cols-4 gap-4 mt-6">
      {stats?.map((item, index) => (
        <div key={index} className="bg-pink-100 p-4 rounded-lg text-center">
          <h3 className="text-lg font-bold">{item.value}</h3>
          <p className="text-gray-600">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export default Stats;
