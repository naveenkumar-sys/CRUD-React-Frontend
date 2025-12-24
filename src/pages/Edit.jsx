import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Edit = ({ id }) => {
  const [formdata, setFormdata] = useState({
    username: "",
    age: "",
    DOB: "",
    profile: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormdata((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const fetchData = async () => {
    try {
      const res = await axios.get(`https://crud-for-user-backend-2.onrender.com/api/user/get/${id}`);
      setFormdata(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`https://crud-for-user-backend-2.onrender.com/api/user/update/${id}`, formdata);
      alert("The user is updated successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <form
        className="flex flex-col gap-3 border w-100 p-5 m-5 mx-auto rounded-lg"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="username">username</label>
          <input
            type="text"
            name="username"
            value={formdata.username}
            placeholder="Enter product name"
            className="border px-3 "
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="age">Age</label>
          <input
            type="text"
            name="age"
            value={formdata.age}
            placeholder="Enter product price"
            className="border px-3 "
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="DOB">DOB</label>
          <input
            type="text"
            name="DOB"
            value={formdata.DOB}
            placeholder="Enter product Description"
            className="border px-3"
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="profile">profile</label>
          <input
            type="text"
            name="profile"
            value={formdata.profile}
            placeholder="Image URL"
            className="border px-3"
            onChange={handleChange}
          />
        </div>
        <div>
          <button
            type="submit"
            className="bg-amber-500 px-3 py-1 rounded-xl cursor-pointer"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Edit;
