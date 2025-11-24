import { Link } from "react-router-dom";
import { Palette, Brush, Paintbrush, Frame } from "lucide-react";

const Success = () => {
  const phoneNumber = "8425022554";
  const message = "Hello, I have just registered for the drawing class and would like to ask a few questions about the course. Could you please provide more details?";
  const encodeMessage = encodeURIComponent(message);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50 relative overflow-hidden py-12 flex items-center justify-center">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Left Side Elements (will be hidden on smaller screens) */}
        <div className="absolute top-10 left-10 transform -rotate-12 opacity-20 animate-float-slow hidden md:block">
          <Palette size={180} className="text-teal-500" />
        </div>
        <div className="absolute top-40 left-32 transform rotate-45 opacity-25 animate-float hidden sm:block">
          <Brush size={150} className="text-indigo-400" />
        </div>

        {/* Right Side Elements (will be hidden on smaller screens) */}
        <div className="absolute top-1/4 right-20 transform rotate-45 opacity-20 animate-float hidden lg:block">
          <Paintbrush size={170} className="text-blue-400" />
        </div>
        <div className="absolute bottom-1/3 right-24 transform rotate-12 opacity-20 animate-float hidden xl:block">
          <Frame size={150} className="text-teal-400" />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl text-center">
        {/* Success Message */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500 mb-6">
            Registration Successful!
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Thank you for registering! If you have any questions, feel free to{" "}
            <span className="text-teal-600 font-semibold hover:text-teal-700 transition duration-300">
              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                contact us on WhatsApp
              </a>
            </span>
            , and we&apos;ll reach out to you soon.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-gradient-to-r from-teal-500 to-blue-500 text-white py-3 px-8 rounded-full text-lg font-semibold hover:from-teal-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <Paintbrush className="mr-2 h-5 w-5" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
