import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const [formdata, setFormdata] = useState({
    username: "",
    age: "",
    DOB: "",
    profile: "",
  });

  const navigate=useNavigate();

  const handleChange = (e) => {
    setFormdata((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://crud-for-user-backend-2.onrender.com/api/user/create", formdata);
      alert("The user is created successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
        <div className=" w-full flex items-center justify-center">
      <form
        action=""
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

    </div>
    
  );
};

export default Create;
