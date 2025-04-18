import { ArrowLeftCircleIcon } from "@heroicons/react/24/outline";
import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();

  // Handle different types of errors
  let errorMessage = "An unknown error occurred";
  let statusCode = 404;

  if (isRouteErrorResponse(error)) {
    statusCode = error.status || 404;
    errorMessage = error.statusText || error.data?.message || "Page not found";
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="md:flex">
          {/* Left side with image and status code */}
          <div className="md:w-1/2 relative bg-indigo-50 flex items-center justify-center p-6">
            <img
              src="https://cdni.iconscout.com/illustration/premium/thumb/404-error-7621857-6167011.png"
              alt="404 error illustration"
              className="max-w-full h-auto object-cover animate-pulse"
            />
            <div className="absolute top-4 left-4 bg-indigo-600 text-white text-lg font-bold px-3 py-1 rounded-md">
              {statusCode}
            </div>
          </div>

          {/* Right side with content */}
          <div className="p-8 md:w-1/2 flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Oops!</h1>
            <p className="text-lg text-gray-700 mb-2">
              Sorry, an unexpected error has occurred.
            </p>
            <p className="text-indigo-600 font-medium mb-6 italic">
              {errorMessage}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium transition-colors"
              >
                <ArrowLeftCircleIcon scale={20} />
                <span>Back to Home</span>
              </Link>

              <Link
                to="/login"
                className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 hover:bg-gray-50 rounded-lg text-gray-700 font-medium transition-colors"
              >
                <span>Go to Login</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Helpful text at the bottom */}
      <p className="text-gray-500 mt-6 text-center max-w-md">
        If this problem persists, please contact our support team for
        assistance.
      </p>
    </div>
  );
};

export default ErrorPage;
