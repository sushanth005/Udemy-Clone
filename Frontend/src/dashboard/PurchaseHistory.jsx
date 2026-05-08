import React from "react";

function PurchaseHistory({ purchases }) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-bold mb-4">Purchase History</h3>
      {(!purchases || purchases.length === 0) ? (
        <p className="text-gray-500">No purchases yet.</p>
      ) : (
        purchases.map((purchase, idx) => (
          <div key={idx} className="bg-white shadow p-4 rounded-lg mb-2 flex justify-between">
            <div>
              <h4 className="font-semibold">{purchase.courseName}</h4>
              <p className="text-sm text-gray-500">Purchased on {purchase.date}</p>
            </div>
            <p className="text-sm font-bold">₹{purchase.amount}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default PurchaseHistory;
