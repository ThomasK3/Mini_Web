"use client";

import { motion } from "framer-motion";

export default function LocationsPage() {
  const locations = [
    {
      name: "Babryze Nové město",
      address: "Nové město, Prague",
      hours: [
        "Monday - Friday: 11:00 - 22:00",
        "Saturday - Sunday: 12:00 - 23:00",
      ],
      features: ["Full menu", "Lunch sets", "Table BBQ", "Takeaway"],
      mapEmbed: "nové-město",
    },
    {
      name: "Babryze Vinohrady",
      address: "Vinohrady, Prague",
      hours: [
        "Monday - Friday: 11:00 - 22:00",
        "Saturday - Sunday: 12:00 - 23:00",
      ],
      features: ["Full menu", "Korean fried chicken", "Private dining", "Delivery"],
      mapEmbed: "vinohrady",
    },
    {
      name: "Babryze Manifesto",
      address: "Manifesto Market, Prague",
      hours: [
        "Monday - Thursday: 11:00 - 21:00",
        "Friday - Sunday: 11:00 - 22:00",
      ],
      features: ["Street food style", "Quick service", "Outdoor seating", "Casual dining"],
      mapEmbed: "manifesto",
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
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">FIND US</h1>
            <p className="text-2xl font-sriracha text-brand-gray">
              Three locations across Prague
            </p>
          </motion.div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="space-y-16">
            {locations.map((location, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Info */}
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">{location.name}</h2>
                  <p className="text-xl text-brand-gray mb-6">{location.address}</p>

                  <div className="mb-6">
                    <h3 className="text-2xl font-bold mb-3">OPENING HOURS</h3>
                    {location.hours.map((hour, idx) => (
                      <p key={idx} className="text-lg text-brand-gray mb-1">
                        {hour}
                      </p>
                    ))}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-3">FEATURES</h3>
                    <div className="flex flex-wrap gap-3">
                      {location.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-brand-black text-brand-white text-sm font-bold"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div className="aspect-video bg-brand-gray flex items-center justify-center text-brand-white">
                    <div className="text-center">
                      <div className="text-6xl mb-4">📍</div>
                      <p className="text-xl font-bold">Map Location</p>
                      <p className="text-sm mt-2">{location.mapEmbed}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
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
            <h2 className="text-4xl font-bold mb-6 tracking-tight">VISIT US TODAY</h2>
            <p className="text-xl font-sriracha text-brand-gray mb-8">
              No reservation needed - walk-ins welcome!
            </p>
            <p className="text-lg">
              For large groups (8+), please contact us in advance
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
