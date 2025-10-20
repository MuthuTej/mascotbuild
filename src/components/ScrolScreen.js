import React from "react";
import { motion } from "framer-motion";

const ScrollToExplore = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-black overflow-hidden">
      {/* Background wires/circuits */}
      <motion.div
        className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] bg-[url('/wires.svg')] bg-no-repeat bg-center opacity-10"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      />

      {/* Text */}
      <motion.h1
        className="text-gray-200 text-3xl md:text-5xl font-bold mb-10 text-center tracking-wider"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
      >
        Scroll to Explore
      </motion.h1>

      {/* Animated Scroll Arrow */}
      <motion.div
        className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-1"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        <div className="w-2 h-2 bg-gray-400 rounded-full" />
      </motion.div>

      {/* Additional subtle moving wire lines */}
      <motion.div
        className="absolute top-20 left-10 w-[2px] h-40 bg-gray-700"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-[2px] h-40 bg-gray-700"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
    </div>
  );
};

export default ScrollToExplore;
