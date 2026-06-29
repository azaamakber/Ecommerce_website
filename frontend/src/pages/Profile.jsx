import { useEffect, useState } from "react";
import API from "../api/api";

function Profile() {

  const [user, setUser] = useState({
    full_name: "",
    email: "",
    phone: ""
  });

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    try {

      const res = await API.get("/auth/profile");

      setUser(res.data);

    } catch (error) {

      console.log(error);

      alert("Please Login First");

    }

  };

  const updateProfile = async (e) => {

    e.preventDefault();

    try {

      const res = await API.put("/auth/profile", {

        full_name: user.full_name,
        phone: user.phone

      });

      alert(res.data.message);

    } catch (error) {

      console.log(error);

      alert("Profile Update Failed");

    }

  };

  const changePassword = async (e) => {

    e.preventDefault();

    try {

      const res = await API.put("/auth/change-password", {

        oldPassword,
        newPassword

      });

      alert(res.data.message);

      setOldPassword("");
      setNewPassword("");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Password Change Failed"
      );

    }

  };

  return (

    <div className="container mt-5">

      <div className="row">

        <div className="col-md-6">

          <div className="card shadow p-4">

            <h2>User Profile</h2>

            <hr />

            <img
              src="/images/user-avatar.jpg"
              alt="User"
              width="120"
              className="mb-3"
            />

            <form onSubmit={updateProfile}>

              <label className="form-label">
                Full Name
              </label>

              <input
                className="form-control mb-3"
                value={user.full_name}
                onChange={(e) =>
                  setUser({
                    ...user,
                    full_name: e.target.value
                  })
                }
              />

              <label className="form-label">
                Email
              </label>

              <input
                className="form-control mb-3"
                value={user.email}
                disabled
              />

              <label className="form-label">
                Phone
              </label>

              <input
                className="form-control mb-3"
                value={user.phone || ""}
                onChange={(e) =>
                  setUser({
                    ...user,
                    phone: e.target.value
                  })
                }
              />

              <button
                className="btn btn-primary"
              >
                Update Profile
              </button>

            </form>

          </div>

        </div>

        <div className="col-md-6">

          <div className="card shadow p-4">

            <h2>Change Password</h2>

            <hr />

            <form onSubmit={changePassword}>

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Old Password"
                value={oldPassword}
                onChange={(e) =>
                  setOldPassword(e.target.value)
                }
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
              />

              <button
                className="btn btn-success"
              >
                Change Password
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Profile;