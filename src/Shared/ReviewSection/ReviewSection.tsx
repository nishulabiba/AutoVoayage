import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { FaUser, FaCalendarAlt } from "react-icons/fa";
import { format } from "date-fns";
import { useGetReviewsByIdQuery } from "../../redux/api/api";
import { Review } from "../../types/Types";
import Swal from "sweetalert2";

const StarRatingInput: React.FC<{
  rating: number;
  setRating: (val: number) => void;
}> = ({ rating, setRating }) => {
  return (
    <div className="flex space-x-1 mb-4">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          onClick={() => setRating(star)}
          xmlns="http://www.w3.org/2000/svg"
          fill={star <= rating ? "currentColor" : "none"}
          viewBox="0 0 24 24"
          stroke="currentColor"
          className={`w-6 h-6 cursor-pointer ${
            star <= rating ? "text-yellow-400" : "text-gray-300"
          }`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.91c.969 0 1.371 1.24.588 1.81l-3.976 2.89a1 1 0 00-.364 1.118l1.518 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.89a1 1 0 00-1.175 0l-3.976 2.89c-.784.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.1c-.783-.57-.38-1.81.588-1.81h4.91a1 1 0 00.95-.69l1.518-4.674z"
          />
        </svg>
      ))}
    </div>
  );
};

const ReviewSection: React.FC = () => {
  const [blue, setBlue] = useState(true);
  const { id } = useParams<{ id: string }>();
  const { data: reviewData, isLoading } = useGetReviewsByIdQuery(id!);
  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(0);

  const reviews = useMemo(
    () => (Array.isArray(reviewData?.data) ? reviewData.data : []),
    [reviewData]
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) {
      alert("Please select a rating.");
      return;
    }

    // TODO: Send rating and newReview to backend
 
    Swal.fire({
      title: "Review Submitted!",
      icon: "success",
      confirmButtonText: "OK",
    });
    setNewReview("");
    setRating(0);
  };

  if (isLoading) {
    return (
      <div className="p-6 bg-gray-50 rounded-lg">
        <div className="animate-pulse flex flex-col space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  // if (error) {
  //   console.log(error);
  //   return (
  //     <div className="p-6 bg-red-50 rounded-lg">
  //       <h3 className="text-red-500 font-medium">Failed to load reviews</h3>
  //       <p>Please try again later</p>
  //     </div>
  //   );
  // }

  return (
    <div className="w-full bg-white rounded-xl shadow-sm p-6 mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Customer Reviews
      </h2>

      {/* Review Stats */}
      <div className="flex items-center mb-8">
        <div className="flex items-center mr-4">
          <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center mr-3">
            <span className="text-lg font-bold">{reviews.length}</span>
          </div>
          <div>
            <p className="text-gray-800 font-medium">Total Reviews</p>
          </div>
        </div>
        <div className="flex-1 ml-8">
          <div className="h-2 bg-gray-200 rounded-full w-full">
            <div
              className="h-2 bg-blue-500 rounded-full"
              style={{ width: "70%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Review Form */}
      <form
        onSubmit={handleSubmitReview}
        className="mb-10 bg-gray-50 p-4 rounded-lg"
      >
        <h3 className="text-lg font-medium mb-3">Leave a Review</h3>
        <StarRatingInput rating={rating} setRating={setRating} />
        <div className="mb-4">
          <textarea
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            placeholder="Share your experience with this car..."
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Submit Review
        </button>
      </form>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.length > 0 ? (
          reviews.map((review: Review) => (
            <div
              key={review._id}
              className="border-b border-gray-200 pb-6 last:border-0"
            >
              <div className="flex items-start mb-3">
                <div className="bg-gray-200 rounded-full p-3 mr-3">
                  <FaUser className="text-gray-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {review.userId.name}
                  </p>
                  <p className="text-sm text-gray-500">{review.userId.email}</p>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <FaCalendarAlt className="mr-1" />
                    <span>
                      {format(new Date(review.createdAt), "MMM dd, yyyy")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="ml-12">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-gray-700">{review.review}</p>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        xmlns="http://www.w3.org/2000/svg"
                        fill={star <= review.rating ? "currentColor" : "none"}
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className={`w-5 h-5 ${
                          star <= review.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.91c.969 0 1.371 1.24.588 1.81l-3.976 2.89a1 1 0 00-.364 1.118l1.518 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.89a1 1 0 00-1.175 0l-3.976 2.89c-.784.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.1c-.783-.57-.38-1.81.588-1.81h4.91a1 1 0 00.95-.69l1.518-4.674z"
                        />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  <span className="font-thin">Car Model -</span>{" "}
                  {review?.carId?.name}
                </p>
              </div>

              <div className="flex justify-between mt-4 ml-12">
                <div className="flex items-center">
                  <button
                    onClick={() => setBlue(!blue)}
                    className={
                      blue
                        ? `text-gray-500 hover:text-blue-500 mr-2`
                        : "text-blue-500 hover:text-gray-500 mr-2"
                    }
                  >
                    <span className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className="w-5 h-5 mr-1"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                        />
                      </svg>
                      Helpful
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-12 h-12 mx-auto"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-700">
              No Reviews Yet
            </h3>
            <p className="text-gray-500 mt-1">
              Be the first to review this car
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
