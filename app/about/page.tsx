"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  const values = [
    {
      title: "Authenticity",
      description: "We honor Korean culinary traditions with time-honored recipes and authentic ingredients imported directly from Korea.",
      icon: "🇰🇷",
    },
    {
      title: "Variety",
      description: "From sizzling BBQ to comforting stews, our extensive menu offers something for everyone - whether you're a Korean food veteran or first-timer.",
      icon: "🍱",
    },
    {
      title: "Convenience",
      description: "With three locations across Prague and lunch sets available daily, enjoying Korean cuisine has never been easier.",
      icon: "📍",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-brand-black text-brand-white py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">ABOUT US</h1>
            <p className="text-2xl font-sriracha text-brand-gray">
              Bringing authentic Korean flavors to Prague
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold mb-8 text-center tracking-tight">OUR STORY</h2>
              <div className="space-y-6 text-lg text-brand-gray leading-relaxed">
                <p>
                  Babryze is a Korean restaurant operating in Prague with multiple locations across the city -
                  Nové město, Vinohrady, and Manifesto Market. We&apos;ve become a beloved destination for those
                  seeking authentic and modern Korean cuisine in the heart of Europe.
                </p>
                <p>
                  Our mission is simple: to share the rich, diverse flavors of Korea with the people of Prague.
                  We offer a wide menu of traditional and contemporary Korean dishes, including lunch sets for
                  busy professionals, traditional stews (jjigae) that warm the soul, communal hotpots perfect
                  for sharing, Korean fried chicken with various glazes, and the interactive experience of
                  Korean BBQ.
                </p>
                <p>
                  Whether you&apos;re craving the interactive experience of grilling your own meat at the table,
                  the comfort of a hearty stew, or the crispy satisfaction of Korean fried chicken, Babryze
                  offers a comprehensive Korean culinary experience that caters to all tastes and occasions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-brand-gray text-brand-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 tracking-tight">OUR VALUES</h2>
            <p className="text-xl">What makes Babryze special</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="text-7xl mb-6">{value.icon}</div>
                <h3 className="text-3xl font-bold mb-4">{value.title}</h3>
                <p className="text-lg leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Aesthetic */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold mb-8 tracking-tight">OUR AESTHETIC</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  "Minimalist & Clean",
                  "Elegant Typography",
                  "Structured Readability",
                  "Monochrome Sophistication",
                  "Understated Professionalism",
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="p-4 bg-brand-black text-brand-white font-bold"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-black text-brand-white py-16">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6 tracking-tight">JOIN US FOR A MEAL</h2>
            <p className="text-xl font-sriracha text-brand-gray mb-8">
              Experience the authentic taste of Korea in Prague
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
