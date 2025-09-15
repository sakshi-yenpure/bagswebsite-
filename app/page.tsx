"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="font-serif bg-white text-gray-900 scroll-smooth">
      {/* Navbar - Centered */}
      <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-md shadow-sm py-6">
        <div className="flex flex-col items-center">
          <h1 className="text-4xl font-extrabold tracking-widest text-gray-900">
            SELORA
          </h1>
          <div className="flex space-x-10 mt-4 text-lg font-light">
            <Link
              href="#highlights"
              className="hover:text-pink-600 transition"
            >
              Handbags
            </Link>
            <Link
              href="#lookbook"
              className="hover:text-pink-600 transition"
            >
              Sling Bags
            </Link>
            <Link
              href="#craft"
              className="hover:text-pink-600 transition"
            >
              Travel Bags 
            </Link>

              <Link
              href="#craft"
              className="hover:text-pink-600 transition"
            >
              Mens Bags 
            </Link>
              <Link
              href="#craft"
              className="hover:text-pink-600 transition"
            >
              Fall 2025 Collection 
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-purple-50">
        <div className="text-center px-8">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6"
          >
            Luxury Made <br /> For Everyday
          </motion.h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Crafted with precision, Selora bags combine timeless elegance with
            modern design — a must-have for the fashion-forward.
          </p>
          <Link
            href="#highlights"
            className="px-8 py-3 bg-gray-900 text-white rounded-full tracking-wide hover:bg-pink-700 transition"
          >
            Discover More
          </Link>
        </div>
      </section>

      {/* Section 1 - Luxury Highlights */}
      <section id="highlights" className="px-8 py-24 bg-white">
        <h3 className="text-5xl font-bold text-center text-gray-900 mb-16">
          Our Essence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            {
              title: "Handcrafted",
              desc: "Every Selora bag is meticulously designed with artisanal precision.",
            },
            {
              title: "Minimalist",
              desc: "Clean lines, soft palettes, timeless silhouettes for every occasion.",
            },
            {
              title: "Sustainable",
              desc: "Ethically sourced materials crafted to last and inspire.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl shadow-xl p-10 text-center"
            >
              <h4 className="text-2xl font-semibold mb-4">{item.title}</h4>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 2 - Editorial Lookbook */}
      <section
        id="lookbook"
        className="px-8 py-24 bg-gradient-to-r from-white via-pink-50 to-white"
      >
        <h3 className="text-5xl font-bold text-center text-gray-900 mb-16">
          The Lookbook
        </h3>
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <Image
              src="/hermes.jpg"
              width={500}
              height={350}
              alt="Selora Lookbook 1"
              className="rounded-3xl shadow-lg object-cover"
            />
          </motion.div>
          <div className="flex flex-col space-y-6 text-center md:text-left">
            <h4 className="text-3xl font-semibold text-gray-900">
              Effortless Parisian Chic
            </h4>
            <p className="text-gray-600 text-lg">
              Inspired by the streets of Paris, Selora blends everyday
              functionality with runway-ready glamour. Each design carries the
              spirit of modern femininity.
            </p>
            <Link
              href="#"
              className="px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-pink-700 transition w-fit mx-auto md:mx-0"
            >
              Explore Lookbook
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3 - Craft of Selora */}
      <section
        id="craft"
        className="px-8 py-24 bg-gradient-to-r from-white via-pink-50 to-purple-50"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left order-2 md:order-1"
          >
            <h3 className="text-5xl font-bold text-gray-900 mb-6">
              The Craft of Selora
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Behind every Selora bag lies hours of artistry, passion, and
              meticulous attention to detail. From hand-picked leather to
              timeless stitching, each piece is crafted to embody elegance that
              lasts.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our artisans don’t just make bags—they create heirlooms. A Selora
              piece isn’t just owned, it’s experienced.
            </p>
            <button className="px-8 py-3 bg-gray-900 text-white rounded-full shadow-lg hover:bg-pink-500 transition">
              Discover the Process
            </button>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden rounded-3xl shadow-xl order-1 md:order-2"
          >
            <Image
              src="/Handmade.jpg"
              alt="Selora Craftsmanship"
              width={600}
              height={600}
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200 py-12 text-center">
        <h4 className="text-2xl font-bold tracking-wider mb-4">SELORA</h4>
        <p className="mb-2">
          &copy; {new Date().getFullYear()} Selora. All Rights Reserved .
        </p>
        <p>
          Follow us on{" "}
          <Link href="#" className="text-pink-400 hover:underline">
            @selora_bags
          </Link>
        </p>
        <p className="mb-2">
        Created by Sakshi Yenpure .
        </p>
      </footer>
    </div>
  );
}
