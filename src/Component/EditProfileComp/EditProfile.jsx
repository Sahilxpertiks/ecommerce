import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProfile,
  updateProfile,
  deleteProfile,
} from "../../Redux/slices/userProfileSlice";
import { removeAuthCookie } from "../../Redux/cookies";

const EditProfile = () => {
  const dispatch = useDispatch();
  const { profile, loading, error } = useSelector((state) => state.profile);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
      });
    }
  }, [profile]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProfile(formData))
      .unwrap()
      .then(() => {
        alert("Profile updated successfully!");
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to update profile");
      });
  };
  const handleDelete = () => {
    if (
      window.confirm(
        "Are you sure you want to delete your account? This action cannot be undone."
      )
    ) {
      dispatch(deleteProfile())
        .unwrap()
        .then(() => {
          alert("Your profile has been deleted.");
          removeAuthCookie();

          window.location.href = "/login";
        })
        .catch((err) => {
          console.error(err);
          alert("Failed to delete profile");
        });
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl bg-white rounded-2xl lg:rounded-bl-[30%]  shadow-md flex flex-col lg:flex-row overflow-hidden"
      >
        {/* Left Side */}
        <div className="bg-black text-white flex flex-col justify-center items-center p-8 lg:w-1/2 w-full rounded-t-2xl lg:rounded-tl-2xl lg:rounded-bl-[30%] lg:rounded-tr-[30%]">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold mb-2">
              Welcome To Your Profile
            </h2>
            <p className="text-sm mb-4">
              Update your information and keep things up to date.
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col justify-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-black opacity-70 mb-6">
            Edit Profile
          </h1>

          <div className="space-y-4">
            <div className="mb-4 flex flex-col md:flex-row gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full md:w-1/2 py-3 pl-5 pr-5 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
              />

              <input
                type="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full md:w-1/2 py-3 pl-5 pr-5 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
              />
            </div>

            <div className="mb-4 flex flex-col md:flex-row gap-4">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full md:w-[100%] py-3 pl-5 pr-5 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
              />
            </div>
            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-[#D10024] w-1/3 py-3 rounded-lg text-white font-bold text-lg"
              >
                Update
              </button>
              <button
                onClick={handleDelete}
                className="bg-[#D10024] w-1/3 py-3 rounded-lg text-white font-bold text-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
