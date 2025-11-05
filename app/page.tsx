"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-brand-black text-brand-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)',
            }}
          />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-9xl font-bold mb-6 tracking-tight">
              BABRYZE
            </h1>
            <p className="text-2xl md:text-4xl font-sriracha mb-8 text-brand-gray">
              Craving some Korean BBQ?
            </p>
            <p className="text-xl md:text-2xl mb-12">
              Join us for a feast of flavors!
            </p>
            <div className="flex gap-6 justify-center flex-wrap">
              <Link
                href="/menu"
                className="px-8 py-4 bg-brand-white text-brand-black hover:bg-brand-gray hover:text-brand-white transition-all duration-300 text-lg font-bold"
              >
                VIEW MENU
              </Link>
              <Link
                href="/locations"
                className="px-8 py-4 border-2 border-brand-white text-brand-white hover:bg-brand-white hover:text-brand-black transition-all duration-300 text-lg font-bold"
              >
                FIND US
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 border-2 border-brand-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-brand-white rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">OUR SPECIALTIES</h2>
            <p className="text-xl text-brand-gray">Authentic Korean flavors in the heart of Prague</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Korean BBQ",
                description: "Premium cuts grilled to perfection at your table",
                emoji: "🔥",
              },
              {
                title: "Traditional Jjigae",
                description: "Hearty Korean stews bursting with authentic flavors",
                emoji: "🍲",
              },
              {
                title: "Korean Fried Chicken",
                description: "Crispy, juicy, and irresistibly delicious",
                emoji: "🍗",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-brand-black text-brand-white p-8 hover:bg-brand-gray transition-colors duration-300"
              >
                <div className="text-6xl mb-4">{item.emoji}</div>
                <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                <p className="text-lg text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-brand-gray text-brand-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">WHY BABRYZE?</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              {
                title: "Authenticity",
                description: "Traditional Korean dishes prepared with time-honored recipes",
              },
              {
                title: "Variety",
                description: "Extensive menu with hotpots, BBQ, and signature dishes",
              },
              {
                title: "Convenience",
                description: "Multiple locations and lunch menus across Prague",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                <p className="text-lg">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-black text-brand-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">READY TO DINE?</h2>
            <p className="text-2xl font-sriracha mb-12 text-brand-gray">
              Visit us at one of our Prague locations
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-brand-white text-brand-black hover:bg-brand-gray hover:text-brand-white transition-all duration-300 text-xl font-bold"
            >
              GET IN TOUCH
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
