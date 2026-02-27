import { HiSparkles } from "react-icons/hi";

const ComingSoon = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-b from-yellow-100 to-white">
      <div className="text-center">
        {/* Icon */}
        <HiSparkles className="text-yellow-500 mx-auto mb-4 animate-pulse" size={50} />

        {/* Text */}
        <h1 className="text-2xl md:text-4xl font-semibold text-gray-800">
          We are launching <span className="text-yellow-600">Gold and Diamonds</span> soon.
        </h1>
      </div>
    </div>
  );
};

export default ComingSoon;
