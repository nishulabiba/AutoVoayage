import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useTContext } from "../../hooks/useContext";

const AboutUs = () => {
  const { theme } = useTContext();
  const teamMembers = [
    {
      id: 1,
      name: "John Smith",
      role: "CEO & Founder",
      bio: "With over 20 years in the automotive industry, John founded CarRental with a vision to transform the car rental experience.",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      role: "Customer Experience Director",
      bio: "Sarah ensures every customer receives exceptional service from booking to return.",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "Fleet Manager",
      bio: "Michael oversees our diverse fleet of vehicles, ensuring they're maintained to the highest standards.",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    },
    {
      id: 4,
      name: "Amelia Rodriguez",
      role: "Technology Officer",
      bio: "Amelia leads our digital initiatives, making car rental seamless through innovative technology.",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300&q=80",
    },
  ];

  const fleetCategories = [
    {
      id: 1,
      name: "Economy",
      description:
        "Fuel-efficient cars perfect for city driving and budget-conscious travelers.",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    },
    {
      id: 2,
      name: "Luxury",
      description:
        "Premium vehicles offering superior comfort and style for those special occasions.",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    },
    {
      id: 3,
      name: "SUVs",
      description:
        "Spacious and versatile vehicles ideal for family trips and outdoor adventures.",
      image:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    },
    {
      id: 4,
      name: "Electric",
      description:
        "Eco-friendly electric vehicles for environmentally conscious customers.",
      image:
        "https://images.unsplash.com/photo-1593941707882-a56bbc8e7595?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    },
  ];

  const values = [
    {
      id: 1,
      title: "Customer First",
      description:
        "We prioritize customer satisfaction above all else, providing personalized service to meet your unique needs.",
    },
    {
      id: 2,
      title: "Quality Vehicles",
      description:
        "Our fleet is regularly maintained and updated to ensure safety, reliability, and comfort.",
    },
    {
      id: 3,
      title: "Environmental Responsibility",
      description:
        "We're committed to reducing our carbon footprint with fuel-efficient and electric vehicles.",
    },
    {
      id: 4,
      title: "Transparency",
      description:
        "No hidden fees or surprises - we believe in clear and honest pricing for our customers.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us | CarRental</title>
        <meta
          name="description"
          content="Learn about CarRental's history, team, fleet, and values."
        />
      </Helmet>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-200 text-white">
        <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              About Us
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-xl">
              Get to know the team behind the wheels and our commitment to
              exceptional service.
            </p>
          </div>
        </div>
      </div>

      {/* Company History Section */}
      <section className={theme ? "py-16 bg-slate-900 " : "py-16 bg-white"}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
              Our Story
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-600 sm:text-4xl">
              Driving Excellence Since 2010
            </p>
            <div className="mt-8 lg:mx-auto lg:max-w-3xl">
              <p className="text-lg text-gray-600">
                Founded in 2010, CarRental began with a simple mission: to
                provide quality vehicles at affordable prices with exceptional
                customer service. What started as a small operation with just 5
                cars has grown into a nationwide service with locations in over
                50 cities.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                Our vision is to transform the car rental experience through
                technology, transparency, and a customer-first approach. We
                believe everyone deserves a reliable, comfortable vehicle that
                meets their needs without the hassle traditionally associated
                with car rentals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section
        className={
          theme
            ? "py-16 bg-gradient-to-b from-slate-900 to-slate-600"
            : "py-16 bg-gray-50"
        }
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-12">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
              Our Team
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-600 sm:text-4xl">
              Meet the People Behind CarRental
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 lg:mx-auto">
              Our dedicated team works tirelessly to ensure you have the best
              car rental experience possible.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className={
                  theme
                    ? "bg-slate-900 rounded-lg shadow-md overflow-hidden"
                    : "bg-white rounded-lg shadow-md overflow-hidden"
                }
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                  <p className="mt-2 text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Fleet Section */}
      <section
        className={theme ? "py-16 bg-black text-gray-50" : "py-16 bg-white"}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-12">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
              Our Fleet
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-600 sm:text-4xl">
              A Car for Every Occasion
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              From compact economy cars to luxury vehicles, we have the perfect
              car for your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fleetCategories.map((category) => (
              <div
                key={category.id}
                className={
                  theme
                    ? "bg-slate-900 rounded-lg overflow-hidden shadow-md"
                    : "bg-gray-50 rounded-lg overflow-hidden shadow-md"
                }
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-gray-600">{category.description}</p>
                  <Link
                    to="/cars"
                    className="mt-4 inline-flex items-center text-blue-600 font-medium hover:text-blue-800"
                  >
                    View {category.name} Cars
                    <svg
                      className="ml-2 h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values & Commitment Section */}
      <section className={theme ? "py-16 bg-black" : "py-16 bg-white"}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-12">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
              Our Values
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              What Drives Us Forward
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 lg:mx-auto">
              Our values guide every decision we make and service we provide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div key={value.id} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 bg-gradient-to-t from-slate-500 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center mb-12">
            <h2 className="text-base text-blue-200 font-semibold tracking-wide uppercase">
              Get In Touch
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight sm:text-4xl">
              Contact Us
            </p>
            <p className="mt-4 max-w-2xl text-xl text-blue-200 lg:mx-auto">
              We're here to answer any questions you might have.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center items-center mb-4">
                <svg
                  className="h-10 w-10"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Visit Us</h3>
              <p className="mt-2">123 Car Rental Street</p>
              <p>New York, NY 10001</p>
              <p>United States</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center items-center mb-4">
                <svg
                  className="h-10 w-10"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Call Us</h3>
              <p className="mt-2">Main Office: (555) 123-4567</p>
              <p>Customer Support: (555) 765-4321</p>
              <p>Toll-Free: 1-800-CAR-RENT</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center items-center mb-4">
                <svg
                  className="h-10 w-10"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold">Email Us</h3>
              <p className="mt-2">General Inquiries: info@carrental.com</p>
              <p>Customer Support: support@carrental.com</p>
              <p>Business Relations: partners@carrental.com</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-blue-50"
            >
              Contact Us For More Information
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
