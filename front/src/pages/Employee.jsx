import axios from "axios";
import { useState,useEffect } from "react";

const Employee = () => {
  const [ data,setData ] = useState({
    PostID: '',
    FirstName:'',
    LastName: '',
    Gender: '',
    DateOfBirth:'',
    Email: '',
    PhoneNumber: '',
    Position: '',
    HireDate: '',
    Salary: '',
    Status: '',
    Department: '',
    Address:''
  });
  const [ employee,setEmployee ] = useState([]);
  const [ post,setPost ] = useState([]);

  const handleChange = (e) => {
    setData({ ...data,[e.target.name]: e.target.value});
  };
  const handleFetch = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/employee");
      console.log("employees",response.data)
      setEmployee(response.data);
    } catch(error) {
      console.log(error);
      alert('Failed to fetch employees')
    }
  }
  useEffect(() => {
  axios.get("http://localhost:3000/api/post")
    .then(res => setPost(res.data))
    .catch(err => console.log(err));
    
}, []);
useEffect(() => {
  handleFetch();
}, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try { 
      console.log(data);
      const response = await axios.post("http://localhost:3000/api/employee",data);
      console.log(response.data);
      if(response.status === 201) {
        alert('Employee created successfully');
        setData({ 
    PostID: '',
    FirstName:'',
    LastName: '',
    Gender: '',
    DateOfBirth:'',
    Email: '',
    PhoneNumber: '',
    Position: '',
    HireDate: '',
    Salary: '',
    Status: '',
    Department: '',
    Address:'' });
    handleFetch();
      } 
    } catch(error) {
      console.log(error);
      alert('Failed to create employee')

    }
  };
  const handleUpdate = async (id,currentName) => {
    const newName = prompt('Enter new first name', currentName);
    if(!newName) return;
    try {
      await axios.put(`http://localhost:3000/api/employee/${id}`,
      { ...employee.find(emp => emp.EmployeeID === id),FirstName: newName }
    );
    alert('Employee Updated Successfully');
    handleFetch();
    } catch (error) {
      console.log(error);
      alert("Failed to update employee")
    }
  };
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/employee/${id}`);
      alert('Employee deleted successfully');
      handleFetch();
    } catch (error) {
      console.log(error);
      alert('Failed to delete employee')
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-center">Employee Management</h1>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="mb-3">Create Employee</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div>
              <label htmlFor="">Post</label>
              <select name="PostID" value={data.PostID} className="text-white" onChange={handleChange}>
                <option value="" > Select Post</option>
                {post.map((p) => (
      <option key={p.PostID} value={p.PostID}>
        {p.PostName}
      </option>
    ))}
              </select>
            </div>
            <div>
              <label htmlFor="">First Name</label>
              <input type="text" name="FirstName" className="text-white" value={data.FirstName} onChange={handleChange} placeholder="Enter First Name" required />
            </div>
            <div>
              <label htmlFor="">Last Name</label>
              <input type="text" name="LastName" className="text-white" value={data.LastName} onChange={handleChange} placeholder="Enter Last Name" required />
            </div>
            <div>
              <label htmlFor="">Gender</label>
              <select name="Gender"  className="text-white rounded" value={data.Gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </div>
            <div>
              <label htmlFor="">Date Of Birth</label>
              <input type="date" name="DateOfBirth" className="text-white" value={data.DateOfBirth} onChange={handleChange} placeholder="Choose Date" required />
            </div>
            <div>
              <label htmlFor="">Email</label>
              <input type="text" name="Email" className="text-white" value={data.Email} onChange={handleChange} placeholder="Enter Email" required />
            </div>
            <div>
              <label htmlFor="">Phone Number</label>
              <input type="number" name="PhoneNumber" className="text-white" value={data.PhoneNumber} onChange={handleChange} placeholder="Enter Phone Number" required />
            </div>
            <div>
              <label htmlFor="">Position</label>
              <input type="text" name="Position" className="text-white" value={data.Position} onChange={handleChange} placeholder="Enter Position" required />
            </div>
            <div>
              <label htmlFor="">Hire Date</label>
              <input type="date" name="HireDate" className="text-white" value={data.HireDate} onChange={handleChange} placeholder="Choose Hire Date" required />
            </div>
            <div>
              <label htmlFor="">Salary</label>
              <input type="number" name="Salary" className="text-white" value={data.Salary} onChange={handleChange} placeholder="Enter Salary" required />
            </div>
            <div>
              <label htmlFor="">Status</label>
              <select name="Status" className="text-white rounded" value={data.Status} onChange={handleChange} required>
                <option value="">Choose Status</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
            </div>
            <div>
              <label htmlFor="">Department</label>
              <input type="text" name="Department" className="text-white" value={data.Department} onChange={handleChange} placeholder="Enter Department" required />
            </div>
            <div>
              <label htmlFor="">Address</label>
              <input type="text" name="Address" className="text-white" value={data.Address} onChange={handleChange} placeholder="Address" required />
            </div>
            <button className="bg-amber-400">Create Employee</button>
          </form>
        </div>
        <div className="bg-white rounded shadow ">
          <h2>Employees</h2>
          
            <table className="w-full border-collapse">
              <thead className="text-white">
                <tr>
                  <th className="p-2">Name</th>
                  <th className="p-2">Gender</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Phone</th>
                  <th className="p-2">Position</th>
                  <th className="p-2">Post</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employee.map((item) => (
  <tr key={item.EmployeeID} className="border-t text-white">
    <td className="p-2">
      {item.FirstName} {item.LastName}
    </td>
    <td className="p-2">{item.Gender}</td>
    <td className="p-2">{item.Email}</td>
    <td className="p-2">{item.PhoneNumber}</td>
    <td className="p-2">{item.Position}</td>
    <td className="p-2">{item.PostName}</td>

    <td className="p-2 flex gap-2">
      <button
        onClick={() => handleUpdate(item.EmployeeID, item.FirstName)}
        className="bg-blue-500 text-white px-2 py-1 rounded"
      >
        Edit
      </button>

      <button
        onClick={() => handleDelete(item.EmployeeID)}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Delete
      </button>
    </td>
  </tr>
))}

              </tbody>
            </table>
          </div>
        </div>
      </div>
    
  )
}

export default Employee