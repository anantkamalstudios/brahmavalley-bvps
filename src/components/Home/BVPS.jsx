import { motion } from "framer-motion";
import { useSettings } from "../../hooks/usePublicData";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function BVPS() {
  const { data: settings } = useSettings();
  const about = settings?.home?.about;
  const heading = about?.heading || "About BVPS";
  const image = about?.image || "/posters/about.png";
  const text = about?.text || "At Brahma Valley Public School, education extends beyond academics as we nurture curiosity, creativity, and values to lay a strong foundation for every child's lifelong growth. In the Pre-Primary years, we provide a joyful start to learning through play-based activities that develop confidence, imagination, and social skills. From Classes 1 to 8, we follow a balanced approach that combines academics, co-curricular activities, and life skills to shape confident, responsible, and well-rounded individuals. Here, we don't just teach—we inspire, guide, and help every child shine.";

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {heading}
          </h2>
          <div className="w-16 h-1 bg-red-700 mx-auto mt-3 rounded"></div>
        </motion.div>

        {/* Content: image left, text right */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >

          {/* Image */}
          <motion.div variants={itemVariants}>
            <img
              src={image}
              alt="Brahma Valley Public School"
              className="w-full rounded-xl object-cover"
            />
          </motion.div>

          {/* Text */}
          <motion.div variants={itemVariants}>
            <p className="text-gray-700 leading-relaxed text-justify">
              {text}
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

export default BVPS;