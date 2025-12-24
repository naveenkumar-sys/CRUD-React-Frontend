import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = ({ setId }) => {
  const [data, setData] = useState([]);
  const [deleteUser, setDeleteUser] = useState([]);

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://crud-for-user-backend-2.onrender.com/api/user/get"
      );
      setData(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, [deleteUser]);

  const handleEdit = (id) => {
    setId(id);
    navigate(`/edit/${id}`);
  };
  //   console.log(data);
  // console.log(data._id);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `https://crud-for-user-backend-2.onrender.com/api/user/delete/${id}`
      );
      setDeleteUser(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex gap-10 justify-center items-center flex-wrap mt-10 mb-10">
      {data.map((ele) => {
        return (
          <div key={ele._id}>
            <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <a href="#">
                <img
                  className="rounded-t-lg w-70"
                  src={ele.profile}
                  alt={ele.profile}
                />
              </a>
              <div className="p-5">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Name : {ele.username}
                </h5>
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Age : {ele.age}
                </h5>
                <p className=" text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-5">
                  DOB : {ele.DOB}
                </p>
                <button
                  type="button"
                  className="text-gray-900 bg-gradient-to-r from-teal-200 to-lime-200 hover:bg-gradient-to-l hover:from-teal-200 hover:to-lime-200 focus:ring-4 focus:outline-none focus:ring-lime-200 dark:focus:ring-teal-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                  onClick={() => handleEdit(ele._id)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                  onClick={() => handleDelete(ele._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
