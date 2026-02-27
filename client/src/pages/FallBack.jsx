import { AlertCircle } from "lucide-react"; // Install lucide-react for icons: npm install lucide-react

const Fallback = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-pink-500 text-white">
      <div className="text-center p-6 bg-white shadow-xl rounded-2xl max-w-md text-gray-800">
        <div className="flex items-center justify-center mb-4">
          <AlertCircle className="text-red-500 w-16 h-16" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
        <p className="text-lg">
          This website is only accessible from <span className="font-semibold">Qatar</span>.
        </p>
        <p className="text-sm text-gray-600 mt-2">
          If you believe this is a mistake, please contact support.
        </p>
        <button
          onClick={() => (window.location.href = "mailto:dkrajjewelsasia@gmail.com")}
          className="mt-6 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg shadow-lg"
        >
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default Fallback;
