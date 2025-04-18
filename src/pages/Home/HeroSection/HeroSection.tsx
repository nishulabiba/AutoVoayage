import { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import TextTransition, { presets } from "react-text-transition";
import { useGetCarsQuery } from "../../../redux/api/api";
import { Car } from "../../../types/Types";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
type Bookfor = {
  location: string;
  date: Date;
}
const HeroSection = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Bookfor>();
  const [book, setBook] = useState(false);
  const TEXTS = [
    "Drive Into Adventure",
    "The Road Awaits",
    "Travel in Comfort",
  ];
  const [index, setIndex] = useState(0);
  const { data, isLoading } = useGetCarsQuery();
  const cars: Car[] = Array.isArray(data?.data) ? (data?.data as Car[]) : [];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % TEXTS.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [TEXTS.length]);

  const onSubmit = (formData: Bookfor, car: Car) => {
    if (car?.status === "available") {
      setBook(true);
      Swal.fire({
        text: `The car ${car?.name} is available for booking at ${formData.location} on ${formData.date}.`,
      });
    } else {
      Swal.fire({
        text: `The car ${car.name} is already booked.`,
      });
    }
  };

  

  return (
    <section className="relative w-full max-w-7xl mx-auto">
      {isLoading ? (
        <p className="text-center text-white text-xl">Loading cars...</p>
      ) : cars.length > 0 ? (
        <Carousel
          autoPlay
          interval={5000}
          infiniteLoop
          showThumbs={false}
          className="relative"
        >
          {cars.map((car: Car) => (
            <div key={car._id} className="relative h-[650px] overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={car.image}
                alt={`Car ${car.name}`}
              />
              {/* Overlay on individual car */}
              <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center bg-black bg-opacity-40 p-6">
                <div className="mb-4 bg-blue-500 bg-opacity-50 rounded-lg py-2 px-6">
                  <div className="uppercase font-bold text-white text-2xl md:text-4xl">
                    <TextTransition springConfig={presets.wobbly}>
                      {TEXTS[index]}
                    </TextTransition>
                  </div>
                </div>
                <h2 className="text-white text-3xl font-bold">{car.name}</h2>
                {/* Search Bar for Availability */}
                <form
                  onSubmit={handleSubmit((formData: Bookfor) => onSubmit(formData , car))}
                  className="flex flex-col md:flex-row gap-4 mt-6 w-full max-w-lg"
                >
                  <div className="w-full">
                    <input
                      type="text"
                      placeholder="Enter location..."
                      {...register("location", {
                        required: "Location is required",
                      })}
                      className="p-3 w-full border border-gray-300 rounded-lg"
                    />
                    {errors.location && (
                      <p className="text-red-500 text-sm mt-1">
                        Insert your location.
                      </p>
                    )}
                  </div>

                  <div className="w-full">
                    <input
                      type="date"
                      {...register("date", {
                        required: "Date is required",
                        validate: (value) =>
                          new Date(value) >= new Date() ||
                          "Please select a valid date",
                      })}
                      className="p-3 w-full border border-gray-300 rounded-lg"
                    />
                    {errors.date && (
                      <p className="text-red-500 text-sm mt-1">
                        Choose a recent date.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="bg-[#88a4c9]  text-white py-3 px-6 rounded-lg hover:bg-blue-700"
                  >
                 Availability
                  </button>
                </form>
                {/* Call to Action */}
                <button className={book? `mt-4 bg-gradient-to-t from-black to-slate-600 border border-spacing-1 text-white font-bold py-3 px-8 rounded-lg hover:bg-yellow-500`: " hidden"}>
                  Book {car.name} Now
                </button>
              </div>
            </div>
          ))}
        </Carousel>
      ) : (
        <p className="text-center text-white text-xl">No cars available</p>
      )}
    </section>
  );
};

export default HeroSection;
