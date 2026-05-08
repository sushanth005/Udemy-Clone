import React from "react";

function ProfileHeader({ user }) {
  return (
    <div className="bg-white shadow p-6 rounded-lg mb-6">
      <div className="flex items-center space-x-4">
        {user?.profileImageUrl ? (
          <img
            src={user.profileImageUrl}
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600 text-xl font-bold">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </span>
          </div>
        )}
        <div>
          <h2 className="text-2xl font-bold">
            {user?.firstName} {user?.lastName}
          </h2>
          <p className="text-gray-600">{user?.email}</p>
          <p className="text-gray-500">{user?.role}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;