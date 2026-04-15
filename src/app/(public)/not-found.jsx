import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white px-6">
      
      <div className="text-center max-w-xl">
        
        {/* Big 404 */}
        <h1 className="text-8xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-lg">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-semibold mt-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-400 mt-3">
          The page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Button */}
        <div className="mt-6">
          <Link href="/">
            <button className="px-6 py-3 cursor-pointer rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition-all duration-300 shadow-lg">
              ⬅ Back to Home
            </button>
          </Link>
        </div>

        {/* Decorative glow */}
        <div className="absolute inset-0 -z-10 blur-3xl opacity-20 bg-gradient-to-r from-purple-500 to-blue-500"></div>
      
      </div>
    </div>
  );
};

export default NotFound;