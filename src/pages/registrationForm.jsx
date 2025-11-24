import { useState, useContext } from "react";
import { UserContext } from "../context/userContext";
import { Link, useNavigate } from "react-router-dom";
import { Palette, Brush, Pencil, Eraser, PaintBucket, Paintbrush, Scissors, Sticker as ColorPicker, Ruler, Frame } from "lucide-react";
import { LockClosedIcon } from "@heroicons/react/24/solid";

const Register = () => {
  const { handleAddUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [user, setUser] = useState({
    studentName: "",
    parentsName: "",
    email: "",
    age: "",
    contactNo: "",
    emergencyContact: "",
    address: "",
    birthdate: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log("Submitting user data:", user);
      
      // Call the context function to add user
      const success = await handleAddUser(user);
      
      if (success) {
        console.log("User added successfully!");
        
        // Reset form
        setUser({
          studentName: "",
          parentsName: "",
          email: "",
          age: "",
          contactNo: "",
          emergencyContact: "",
          address: "",
          birthdate: ""
        });
        
        alert("User Registered Successfully!");
        navigate("/success");
      } else {
        console.error("Failed to add user");
        alert("Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during registration:", error);
      alert("An error occurred during registration. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Hidden on smaller screens */}
      <div className="absolute top-4 right-4 md:block hidden">
        <Link to="/admin-login">
          <LockClosedIcon className="h-8 w-8 text-teal-600 hover:text-teal-700 cursor-pointer transition duration-300" />
        </Link>
      </div>

      {/* Animated Background Pattern - Hidden on smaller screens */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 md:block hidden"></div>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden md:block hidden">
        {/* Left Side Elements */}
        <div className="absolute top-10 left-10 transform -rotate-12 opacity-20 animate-float-slow">
          <Palette size={180} className="text-teal-500" />
        </div>
        <div className="absolute top-40 left-32 transform rotate-45 opacity-25 animate-float">
          <Brush size={150} className="text-indigo-400" />
        </div>
        <div className="absolute bottom-1/4 left-20 transform -rotate-12 opacity-20 animate-float-slow">
          <Pencil size={160} className="text-purple-400" />
        </div>
        <div className="absolute bottom-40 left-40 transform rotate-45 opacity-25 animate-float">
          <Ruler size={140} className="text-blue-400" />
        </div>

        {/* Right Side Elements */}
        <div className="absolute top-1/4 right-20 transform rotate-45 opacity-20 animate-float">
          <Paintbrush size={170} className="text-blue-400" />
        </div>
        <div className="absolute top-60 right-40 transform -rotate-12 opacity-25 animate-float-slow">
          <ColorPicker size={130} className="text-pink-400" />
        </div>
        <div className="absolute bottom-1/3 right-24 transform rotate-12 opacity-20 animate-float">
          <Frame size={150} className="text-teal-400" />
        </div>
        <div className="absolute bottom-20 right-32 transform rotate-12 opacity-25 animate-float-slow">
          <PaintBucket size={160} className="text-pink-400" />
        </div>

        {/* Center Elements */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-15">
          <Eraser size={300} className="text-gray-400" />
        </div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-20 animate-float">
          <Scissors size={250} className="text-indigo-300" />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto p-6 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500 mb-4">
            Register for Drawing Class
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join our creative community and explore the world of art through our specialized drawing classes
          </p>
        </div>
        
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8">
            {/* Student Name and Parent's Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <label htmlFor="studentName" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                  Student Name
                </label>
                <input
                  type="text"
                  name="studentName"
                  value={user.studentName}
                  onChange={handleChange}
                  placeholder="Enter Student's Name"
                  required
                  disabled={isSubmitting}
                  className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 disabled:opacity-50"
                />
              </div>
              <div className="group">
                <label htmlFor="parentsName" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                  Parent&apos;s Name
                </label>
                <input
                  type="text"
                  name="parentsName"
                  value={user.parentsName}
                  onChange={handleChange}
                  placeholder="Enter Parent's Name"
                  required
                  disabled={isSubmitting}
                  className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Birthdate and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <label htmlFor="birthdate" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                  Birthdate
                </label>
                <input
                  type="date"
                  name="birthdate"
                  value={user.birthdate}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 cursor-pointer disabled:opacity-50"
                />
              </div>
              <div className="group">
                <label htmlFor="email" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  required
                  disabled={isSubmitting}
                  className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Age Group */}
            <div className="group">
              <label htmlFor="age" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                Age Group
              </label>
              <select
                name="age"
                value={user.age}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 cursor-pointer disabled:opacity-50"
              >
                <option value="">Select Age Group</option>
                {[...Array(18).keys()].map((age) => (
                  <option key={age + 1} value={age + 1}>
                    {age + 1}
                  </option>
                ))}
              </select>
            </div>

            {/* Contact Numbers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <label htmlFor="contactNo" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                  Contact Number
                </label>
                <input
                  type="text"
                  name="contactNo"
                  value={user.contactNo}
                  onChange={handleChange}
                  placeholder="Enter Contact No."
                  required
                  minLength={10}
                  maxLength={10}
                  disabled={isSubmitting}
                  className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 disabled:opacity-50"
                />
              </div>
              <div className="group">
                <label htmlFor="emergencyContact" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                  Emergency Contact
                </label>
                <input
                  type="text"
                  name="emergencyContact"
                  value={user.emergencyContact}
                  onChange={handleChange}
                  placeholder="Enter Emergency Contact No."
                  required
                  minLength={10}
                  maxLength={10}
                  disabled={isSubmitting}
                  className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Address */}
            <div className="group">
              <label htmlFor="address" className="block text-lg font-medium text-teal-600 mb-2 group-hover:text-teal-500 transition-colors">
                Address
              </label>
              <textarea
                name="address"
                value={user.address}
                onChange={handleChange}
                placeholder="Enter Address"
                rows={4}
                disabled={isSubmitting}
                className="w-full p-4 mt-1 border border-teal-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white/90 hover:bg-white transition-all duration-300 resize-none disabled:opacity-50"
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full p-4 bg-teal-500 text-white text-lg font-bold rounded-xl hover:bg-teal-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Registering..." : "Register Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;