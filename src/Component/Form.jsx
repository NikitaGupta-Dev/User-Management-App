import { useState,useEffect } from "react";

export const Form = ({ onAddUser , updateData, setUpdateData }) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const handleChange = (e) => {
  const { name, value } = e.target;
  return setForm((prevForm) => ({
    ...prevForm,
    [name]: value,
  }));
  };


  useEffect(() => {
  updateData && setForm({
    name: updateData.name || "",
    phone: updateData.phone || "",
    email: updateData.email || "",
  });
  }, [updateData]);

const updatepost = async () => {
    try {
  
      const res = await updateUser(updateData.id, form);
      if (res.status === 200) {
        setForm((prev)=>{
          return prev.map((curElem)=>{
            return curElem.id===updateData.id ? res.data : curElem;
          })
        })
      }
    } catch (err) {
      alert("Failed to update user: " + err.message);
    }

}
  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      alert("Please fill all fields.");
      return;
    }
    onAddUser(form);
    setForm({ name: "", phone: "", email: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-xl p-8 w-full max-w-5xl 
      flex flex-col gap-6 md:flex-row md:items-end md:gap-5"
      style={{ padding: "1rem" }}
    >
      <div className="flex-1">
        <label className="block text-gray-800 font-semibold text-sm mb-2">
          Name:
        </label>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          className="w-full border-2 border-gray-300 rounded-sm px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex-1">
        <label className="block text-gray-800 font-semibold text-sm ">
          Phone no:
        </label>
        <input
          type="number"
          name="phone"
          placeholder="Enter phone number"
          className="w-full border-2 border-gray-300 rounded-sm px-8 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          value={form.phone}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex-1">
        <label className="block text-gray-800 font-semibold text-sm mb-2">
          Email:
        </label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          className="w-full border-2 border-gray-300 rounded-sm px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          value={form.email}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-lg transition-all hover:shadow-xl transform hover:scale-105  " style={{paddingBlock:"2px",paddingInline:"5px"}}
      >
        Add User
      </button>
    </form>
  );
};
