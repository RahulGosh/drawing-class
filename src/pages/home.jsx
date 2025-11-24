import {
  ChatBubbleLeftEllipsisIcon,
  LockClosedIcon,
} from "@heroicons/react/24/solid";
import {
  Palette,
  Brush,
  Paintbrush,
  Frame,
} from "lucide-react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const HomePage = () => {
  const phoneNumber = "8425022554"; // Replace with your WhatsApp phone number (include country code)

  // Predefined message for unregistered users
  const message =
    "Hello, I'm interested in enrolling in the drawing class and would like more information.";
  const encodeMessage = encodeURIComponent(message);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 relative overflow-hidden py-12">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Left Side Elements */}
        <div className="absolute top-10 left-10 transform -rotate-12 opacity-20 animate-float-slow">
          <Palette size={180} className="text-teal-500" />
        </div>
        <div className="absolute top-40 left-32 transform rotate-45 opacity-25 animate-float">
          <Brush size={150} className="text-indigo-400" />
        </div>

        {/* Right Side Elements */}
        <div className="absolute top-1/4 right-20 transform rotate-45 opacity-20 animate-float">
          <Paintbrush size={170} className="text-blue-400" />
        </div>
        <div className="absolute bottom-1/3 right-24 transform rotate-12 opacity-20 animate-float">
          <Frame size={150} className="text-teal-400" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Success Message */}
        <div className="absolute top-[-2.3rem] right-4 sm:top-4">
          <Link to="/admin-login">
            <LockClosedIcon className="h-8 w-6 sm:w-8 text-teal-600 hover:text-teal-700 cursor-pointer transition duration-300" />
          </Link>
        </div>
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500 mb-6">
            DRAWING CLASSES
          </h1>
        </div>

        {/* Course Information Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {/* Tutor Profile Card */}
          <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white/20 transform hover:scale-[1.02] transition-all duration-300">
            <div className="relative">
              <div className="absolute -top-4 -right-4">
                <Palette className="h-12 w-12 text-teal-500 opacity-20 animate-float" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-teal-700 mb-6">
                Meet Your Tutor: Nandini Puniwala
              </h3>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  Nandini Puniwala is an experienced artist and educator with
                  over 2 years of teaching experience. She holds a degree in
                  Fine Arts and has worked with students of all skill levels,
                  from beginners to advanced.
                </p>
                <p className="text-lg leading-relaxed">
                  Nandini believes in fostering creativity and self-expression
                  through personalized instruction. Her approach is to make each
                  lesson engaging, encouraging students to explore their own
                  style while learning essential techniques.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Information Card */}
          <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white/20 transform hover:scale-[1.02] transition-all duration-300">
            <div className="relative">
              <div className="absolute -top-4 -right-4">
                <Brush className="h-12 w-12 text-blue-500 opacity-20 animate-float-slow" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-teal-700 mb-6">
                Tutor Information
              </h2>
              <div className="space-y-4">
                <InfoItem label="Tutor Name" value="Nandini Puniwala" />
                <InfoItem label="Email" value="nandinipuniwala@gmail.com" />
                <InfoItem label="Phone No" value="8425022554" />
                <InfoItem
                  label="Address"
                  value="E/1302, Upper East 97, Upper Govind Nagar, Behind Poddar School, Malad East, Mumbai-400097"
                />
                <InfoItem
                  label="Qualification"
                  value="BA, Bachelor's in Arts & Diploma in Interior Designing"
                />
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold text-teal-700 mb-4">
                  Have any questions?
                </h3>
                <div className="flex items-center space-x-4">
                  <a
                    href={`https://wa.me/${phoneNumber}?text=${encodeMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-gradient-to-r from-teal-500 to-blue-500 text-white py-2 px-4 rounded-full text-md font-semibold hover:from-teal-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <ChatBubbleLeftEllipsisIcon className="h-5 w-5 mr-2" />
                    WhatsApp
                  </a>
                  <Link
                    to="/registration-form"
                    className="inline-flex items-center justify-center bg-white text-teal-600 border border-teal-500 py-2 px-4 rounded-lg text-md font-semibold hover:bg-teal-500 hover:text-white transition-all duration-300"
                  >
                    Register
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoItem = ({ label, value }) => (
  <p className="text-lg">
    <span className="font-semibold text-teal-600">{label}:</span>{" "}
    <span className="text-gray-700">{value}</span>
  </p>
);

InfoItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default HomePage;