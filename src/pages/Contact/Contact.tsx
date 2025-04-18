import  { useState } from "react";
import { Helmet } from "react-helmet-async";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px"
};

const center = {
  lat: 39.8283,
  lng: -98.5795, // Approximate center of the US
};

const locations = [
  {
    id: 1,
    name: "New York Headquarters",
    position: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: 2,
    name: "Los Angeles Office",
    position: { lat: 34.0522, lng: -118.2437 },
  },
  {
    id: 3,
    name: "Chicago Office",
    position: { lat: 41.8781, lng: -87.6298 },
  },
];

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    submitted: false,
    error: false,
  });

  const handleChange = (e: { target: { name: string; value: unknown; }; }) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setFormState((prev) => ({ ...prev, submitted: true, error: false }));
    } else {
      setFormState((prev) => ({ ...prev, error: true }));
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | CarRental</title>
        <meta
          name="description"
          content="Contact CarRental for inquiries, support, or feedback. We're here to assist you with your car rental needs."
        />
      </Helmet>

      <div className="bg-gradient-to-r from-blue-400 to-blue-100 text-white">
        <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl">
            We're here to help with your car rental needs. Get in touch with our
            team for support, questions, or feedback.
          </p>
        </div>
      </div>

      <section className="py-16 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Send Us a Message
              </h2>
              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                {formState.error && (
                  <div className="bg-red-100 text-red-700 p-4 rounded">
                    Please fill in all required fields.
                  </div>
                )}
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className="w-full p-3 border border-gray-300 rounded"
                  value={formState.name}
                  onChange={handleChange}
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className="w-full p-3 border border-gray-300 rounded"
                  value={formState.email}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number (optional)"
                  className="w-full p-3 border border-gray-300 rounded"
                  value={formState.phone}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  className="w-full p-3 border border-gray-300 rounded"
                  value={formState.subject}
                  onChange={handleChange}
                />
                <textarea
                  name="message"
                  placeholder="Message"
                  
                  className="w-full p-3 border border-gray-300 rounded"
                  value={formState.message}
                  onChange={handleChange}
                  required
                >

                </textarea>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                Our Locations
              </h2>
              <LoadScript googleMapsApiKey="AIzaSyCqwJPqjeA-CwRzXvB7mqMbCVM3i_7L6gI">
                <GoogleMap
                  mapContainerStyle={containerStyle}
                  center={center}
                  zoom={4}
                >
                  {locations.map((loc) => (
                    <Marker key={loc.id} position={loc.position} title={loc.name} />
                  ))}
                </GoogleMap>
              </LoadScript>
              
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
