import React, { useEffect, useState } from "react";
import axios from "axios";

import ProfileHeader from "../dashboard/ProfileHeader";

function Dashboard() {
  const [user, setUser] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/users/me/${userId}`
        );

        setUser(res.data.user);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUser();
  }, [userId]);

  return (
    <div className="p-5">
      <ProfileHeader user={user} />
    </div>
  );
}

export default Dashboard;