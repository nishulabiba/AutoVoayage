import { HeartIcon } from "@heroicons/react/16/solid";
import { Helmet } from "react-helmet-async";
import LazyLoad from "react-lazy-load";
import { useNavigate, useParams } from "react-router-dom";
import { useTContext } from "../../hooks/useContext";
import { Car } from "../../types/Types";
import Swal from "sweetalert2";
import ImageMagnifier from "../../components/Magnifier/Magnifier";
import { useGetCarByIdQuery } from "../../redux/api/api";
import ReviewSection from "../../Shared/ReviewSection/ReviewSection";
import { useState } from "react";

// Optional feature pricing
const featurePricing = {
  insurance: 15,
  gps: 8,
  childSeat: 5,
  roofRack: 10,
  unlimitedMileage: 20,
};

type FeatureType = keyof typeof featurePricing;

const ProductDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data, isLoading } = useGetCarByIdQuery(id!);
  const { addToCart, addFavorite, favoriteItems, deleteFavorite } =
    useTContext();
  const prod: Car | undefined = data?.data;
  const o =
    "https://th.bing.com/th/id/R.470879828c0177b1b5a779abb2680ad2?rik=At8FFDB2yerRew&pid=ImgRaw&r=0";
  const [img, setImg] = useState(prod?.image || o);
  const gallery = [
    `${prod?.image}`,
    "https://th.bing.com/th/id/R.470879828c0177b1b5a779abb2680ad2?rik=At8FFDB2yerRew&pid=ImgRaw&r=0",
    `https://file.kelleybluebookimages.com/kbb/base/evox/CP/8638/2013-Audi-TT-front_8638_032_1825x792_N9N9_cropped.png?interpolation=high-quality&downsize=600:*`,
  ];
  const fav = favoriteItems?.find((i) => prod?._id === i.id);

  const [additionalFeatures, setAdditionalFeatures] = useState<
    Record<FeatureType, boolean>
  >({
    insurance: false,
    gps: false,
    childSeat: false,
    roofRack: false,
    unlimitedMileage: false,
  });

  const calculateTotalPrice = () => {
    if (!prod) return 0;

    let additionalCost = 0;
    Object.entries(additionalFeatures).forEach(([feature, isSelected]) => {
      if (isSelected) {
        additionalCost += featurePricing[feature as FeatureType];
      }
    });

    return prod.pricePerHour + additionalCost;
  };

  const handleFeatureToggle = (feature: FeatureType) => {
    setAdditionalFeatures((prev) => ({
      ...prev,
      [feature]: !prev[feature],
    }));
  };

  const handleBookNow = (product: Car) => {
    Swal.fire({
      title: `Proceed to booking?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff0000",
      cancelButtonColor: "#D1A054",
      confirmButtonText: "Confirm",
    }).then((result) => {
      if (result.isConfirmed) {
        addToCart(product._id);
        navigate("/booking");
      }
    });
  };

  const handleAddToFavorite = (product: Car) => {
    const fav = favoriteItems.find((i) => product._id === i.id);
    if (fav) {
      deleteFavorite(product._id);
    } else {
      addFavorite(product._id);
    }
  };

  return (
    <>
      <Helmet>
        <title>{prod ? `${prod.name} | CarRental` : "Loading..."}</title>
      </Helmet>
      {isLoading ? (
        <div className="flex justify-center items-center h-screen">
          <div className="loader">Loading...</div>
        </div>
      ) : (
        <div className="flex flex-col max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 my-8">
            {/* Image Section */}
            <div className="md:w-1/2">
              <LazyLoad>
                <div className="relative">
                  <ImageMagnifier key={img} imgSrc={`${img}`} zoom={5} />
                  <div className="absolute right-4 top-4">
                    <button
                      onClick={() => prod && handleAddToFavorite(prod)}
                      className="bg-white p-2 rounded-full shadow-md hover:shadow-lg transition-all"
                    >
                      <HeartIcon
                        className={`w-6 h-6 ${
                          fav ? "text-red-500" : "text-gray-400"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </LazyLoad>

              <div className="flex gap-10">
                {gallery.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Thumbnail ${index}`}
                    className="w-20 h-20 object-cover rounded cursor-pointer hover:opacity-80"
                    onClick={() => setImg(img)}
                  />
                ))}
              </div>
            </div>

            {/* Details Section */}
            <div className="md:w-1/2 flex flex-col gap-5">
              <h1 className="text-3xl font-bold text-slate-700">
                {prod?.name}
              </h1>

              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-5 h-5 text-yellow-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                </div>
                <span className="text-gray-500">(24 reviews)</span>
              </div>

              <div className="text-2xl font-bold text-slate-800">
                ${prod?.pricePerHour}
                <span className="text-sm text-gray-500">/hour</span>
              </div>

              <p className="text-gray-600">{prod?.description}</p>

              <div className="grid grid-cols-2 gap-4 my-4">
                <div className="flex flex-col">
                  <span className="text-gray-500">Category</span>
                  <span className="font-semibold uppercase">{prod?.type}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-500">Status</span>
                  <span
                    className={`font-semibold ${
                      prod?.status === "available"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {prod?.status === "available" ? "Available" : "Unavailable"}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-500">Passengers</span>
                  <span className="font-semibold">{4}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gray-500">Transmission</span>
                  <span className="font-semibold">{"Automatic"}</span>
                </div>
              </div>

              <div className="my-4">
                <h3 className="font-bold text-lg mb-3">Key Features</h3>
                <p>{prod?.features}</p>
              </div>

              {/* Optional Features */}
              {prod?.status === "available" && (
                <div className="my-4">
                  <h3 className="font-bold text-lg mb-3">
                    Add Optional Features
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.keys(featurePricing).map((key) => {
                      const feature = key as FeatureType;
                      return (
                        <div className="flex items-center gap-2" key={feature}>
                          <input
                            type="checkbox"
                            id={feature}
                            checked={additionalFeatures[feature]}
                            onChange={() => handleFeatureToggle(feature)}
                            className="w-4 h-4"
                          />
                          <label htmlFor={feature}>
                            {feature
                              .replace(/([A-Z])/g, " $1")
                              .replace(/^./, (str) => str.toUpperCase())}{" "}
                            (${featurePricing[feature]}/day)
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Price Summary */}
              {prod?.status === "available" && (
                <div className="bg-gray-50 p-4 rounded-lg my-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Base price:</span>
                    <span>${prod.pricePerHour}/hour</span>
                  </div>
                  {Object.entries(additionalFeatures).map(
                    ([feature, isSelected]) =>
                      isSelected && (
                        <div key={feature} className="flex justify-between">
                          <span className="text-gray-600">
                            {feature
                              .replace(/([A-Z])/g, " $1")
                              .replace(/^./, (str) => str.toUpperCase())}
                            :
                          </span>
                          <span>
                            ${featurePricing[feature as FeatureType]}/hour
                          </span>
                        </div>
                      )
                  )}
                  <div className="flex justify-between font-bold mt-2 pt-2 border-t">
                    <span>Total:</span>
                    <span>${calculateTotalPrice()}/day</span>
                  </div>
                </div>
              )}

              {/* Book Button */}
              {prod?.status === "available" ? (
                <button
                  onClick={() => prod && handleBookNow(prod)}
                  className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded transition-colors"
                >
                  Book Now
                </button>
              ) : (
                <button
                  disabled
                  className="mt-4 bg-gray-300 text-gray-500 font-bold py-3 px-6 rounded cursor-not-allowed"
                >
                  Currently Unavailable
                </button>
              )}
            </div>
          </div>

          {/* Reviews */}
          <div className="my-8">
            <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
            <ReviewSection />
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
