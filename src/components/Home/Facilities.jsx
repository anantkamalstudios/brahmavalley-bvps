import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useSettings } from "../../hooks/usePublicData";

const defaultFacilities = [
  {
    title: "Hostels",
    description:
      "Brahma Valley Public School offers a safe, hygienic, and well-supervised hostel facility with nutritious meals and a homely environment for students.",
    image: "/facilities/Secure Hostels.webp",
  },
  {
    title: "Medical",
    description: "Brahma Valley Public School ensures student safety with on-campus first-aid and prompt medical support.",
    image: "/facilities/Medical2.jpg",
  },
  {
    title: "Food",
    description:
      "Brahma Valley Public School provides hygienic, nutritious, and well-balanced meals to support students’ health and overall development.",
    image: "/posters/food1.jpg",
  },
  {
    title: "Sports",
    description:
      "sports and physical education play a vital role in the holistic development of every student.",
    image: "/facilities/Sports.jpg",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Facilities = () => {
  const { data: settings } = useSettings();
  const block = settings?.home?.facilities;
  const heading = block?.heading || "Our World-Class Facilities";
  const facilities = block?.items?.length ? block.items : defaultFacilities;

  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            {heading}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -8 }}
              className="bg-white text-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className="h-40 overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5 text-center">
                <h3 className="font-semibold text-lg mb-2">
                  {facility.title}
                </h3>
                <p className="text-sm text-gray-600 italic">
                  {facility.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Button */}
        <div className="text-center mt-12">
          <Link
            to="/food"
            className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-medium transition-all duration-300"
          >
            See More
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Facilities;