import React, { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../Services/Api";
import { Form } from "./Form";
export const Post = () => {
  const [data, setData] = useState([]);
  const [updateData, setUpdateData] = useState({

  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const usersData = async () => {
    try {
      setLoading(true);
      const res = await fetchUsers();
      setData(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch users" + err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    usersData();
  }, []);

//delete user
  const handleDelete = async (id) => {
    try {
      const res = await deleteUser(id);
      if (res.status === 200) {
        setData(data.filter((user) => user.id !== id));
      }
    } catch (err) {
      setError("Failed to delete user: " + err.message);
    }
  };
// update user
const handleUpdate = (CurElem)=>{ setUpdateData(CurElem);

}
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="mb-4 flex justify-center">
            <div className="w-16 h-16 border-4 border-blue-300 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
          <p className="text-xl font-semibold text-gray-700">
            Loading users...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-red-50 to-pink-100 p-4">
        <div className="bg-red-100 border-2 border-red-500 text-red-700 px-8 py-6 rounded-lg text-center">
          <p className="text-lg font-bold mb-4">❌ {error}</p>
          <button
            onClick={usersData}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-indigo-50 to-purple-200 py-12 px-4">
      <div className="w-full flex flex-col items-center">
        {/* Header */}
        <div className="text-center  " style={{ marginBlock: "1rem" }}>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            👥 User Management App
          </h1>

          <div className="h-1 w-24 bg-linear-to-r from-blue-500 to-indigo-500 mt-3 mx-auto rounded-full"></div>
        </div>

        <div className="w-full max-w-5xl mb-12">
          <Form onAddUser={(newUser) => setData([...data, newUser])} updateData={updateData} setUpdateData={setUpdateData} />
        </div>

        <div
          className="w-full max-w-7xl"
          style={{ marginBlock: "1rem", paddingInline: "1rem" }}
        >
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden ">
            <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-4">
              <h2 className="text-2xl font-bold text-white">📊 All Users</h2>
            </div>

            <div
              className="overflow-x-auto"
              style={{ marginBlock: "1rem", paddingInline: "1rem" }}
            >
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-gray-200">
                    <th className="px-6 py-4 text-left font-bold text-gray-800">
                      Name
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-gray-800">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-gray-800">
                      Phone
                    </th>
                    <th className="px-6 py-4 text-center font-bold text-gray-800">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.length === 0 ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-6 py-8 text-center text-gray-500"
                      >
                        <p className="text-lg">
                          No users found. Add one to get started! 🎉
                        </p>
                      </td>
                    </tr>
                  ) : (
                    data.map((CurElem, idx) => {
                      const { id, name, email, phone } = CurElem;
                      return (
                        <tr
                          key={id}
                          className="border-b transition hover:bg-blue-50 "
                        >
                          <td className="px-6 py-4 font-semibold text-gray-900">
                            {name}
                          </td>
                          <td className="px-6 py-4 text-gray-700 break-all">
                            {email}
                          </td>
                          <td className="px-6 py-4 text-gray-700">{phone}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={()=>handleUpdate(CurElem)}
                                className="bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold text-sm transition hover:shadow-lg transform hover:scale-105"
                                style={{
                                  paddingBlock: "px",
                                  paddingInline: "5px",
                                }}
                              >
                                ✏️ Edit
                              </button>
                              <button
                                onClick={() => handleDelete(id)}
                                className="bg-red-500 hover:bg-red-600 text-white  rounded-lg font-semibold text-sm transition hover:shadow-lg transform hover:scale-105"
                                style={{
                                  paddingBlock: "px",
                                  paddingInline: "5px",
                                }}
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-linear-to-r from-gray-900 to-gray-800 px-6 py-4">
              <span
                className="text-white font-semibold text-sm"
                style={{ paddingInline: "5px" }}
              >
                Total Users: {data.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
