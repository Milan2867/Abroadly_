import React from "react";
import image from "../assets/assets_frontend/image3.png";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div>
      {/* Heading Animation */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center text-2xl pt-10 text-gray-500"
      >
        <p>
          CONTACT <span className="text-gray-700 font-semibold">US</span>
        </p>
      </motion.div>

      <div className="my-14 flex flex-col items-center md:flex-row gap-12 mb-28 text-sm">
        {/* Image Animation */}
        <motion.img
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="w-full md:max-w-[360px] rounded-xl shadow-md"
          src={image}
          alt="Contact Image"
        />

        {/* Content Animation */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center items-start gap-6"
        >
          <p className="font-semibold text-lg text-gray-600">Our OFFICE</p>

          <p className="text-gray-500">
            SKIT <br />
            Jaipur, India
          </p>

          <p className="text-gray-500">
            Tel:{" "}
            <a href="tel:+91888888888" className="hover:underline">
              +91 888888888
            </a>
            <br />
            Email:{" "}
            <a
              href="mailto:abroadly@gmail.com"
              className="hover:underline"
            >
              abroadly@gmail.com
            </a>
          </p>

          <p className="font-semibold text-lg text-gray-600">
            Careers at Abroadly
          </p>

          <p className="text-gray-500">
            Learn more about our teams and job openings.
          </p>

          {/* Button Animation */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="border border-black px-8 py-4 text-sm 
            hover:text-white hover:bg-black transition-all duration-300"
          >
            Explore Jobs
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
