import React from "react";
import { motion } from "framer-motion";
import image from "../assets/assets_frontend/image3.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24">
      {/* Heading */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        className="text-center text-3xl pt-12 text-gray-500"
      >
        <p>
          ABOUT <span className="text-gray-800 font-semibold">US</span>
        </p>
      </motion.div>

      {/* About Content */}
      <div className="flex my-14 flex-col md:flex-row gap-14 items-center">
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:max-w-[380px] rounded-2xl shadow-lg"
          src={image}
          alt="About Abroadly"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-6 md:w-2/4 text-[15px] leading-7 text-gray-600"
        >
          <p>
            At <span className="font-medium text-gray-800">Abroadly</span>, we
            make studying abroad simple and stress-free. Choosing the right
            university, managing applications, and securing visas can feel
            overwhelming—but you don’t have to do it alone.
          </p>

          <p>
            With personalized guidance and expert support, we simplify every
            step of the journey. From selecting your dream course to settling
            abroad, Abroadly helps you study confidently and achieve your global
            goals.
          </p>

          <p>
            Abroadly is committed to excellence in international education
            guidance. We continuously enhance our platform using the latest
            tools and insights to deliver reliable and transparent support.
          </p>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Our Vision
            </h3>
            <p>
              To create a seamless study-abroad experience for every student by
              bridging the gap between learners and global universities, making
              international education accessible and achievable.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Why Choose Us */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
        className="text-2xl my-8 text-gray-500"
      >
        <p>
          WHY <span className="text-gray-800 font-semibold">CHOOSE US</span>
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 mb-24 gap-6">
        {[
          {
            title: "Efficiency",
            desc: "Streamlined university applications and expert guidance designed to fit seamlessly into your busy lifestyle.",
          },
          {
            title: "Convenience",
            desc: "Access to a trusted global network of universities and experienced education consultants.",
          },
          {
            title: "Personalization",
            desc: "Tailored course recommendations and timely reminders to keep your study-abroad journey on track.",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="border rounded-2xl px-8 py-10 flex flex-col gap-4 text-[15px] bg-white shadow-sm hover:shadow-xl hover:bg-blue-600 hover:text-white cursor-pointer transition-all"
          >
            <h4 className="text-lg font-semibold">{item.title}</h4>
            <p className="leading-6">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;
