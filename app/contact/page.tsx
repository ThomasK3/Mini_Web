"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  location: string;
  message: string;
};

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    console.log("Form submitted:", data);
    // Here you would typically send the data to your backend
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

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
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">CONTACT US</h1>
            <p className="text-2xl font-sriracha text-brand-gray">
              We&apos;d love to hear from you
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-8">GET IN TOUCH</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">OUR LOCATIONS</h3>
                  <div className="space-y-4 text-lg text-brand-gray">
                    <div>
                      <p className="font-bold text-brand-black">Babryze Nové město</p>
                      <p>Nové město, Prague</p>
                    </div>
                    <div>
                      <p className="font-bold text-brand-black">Babryze Vinohrady</p>
                      <p>Vinohrady, Prague</p>
                    </div>
                    <div>
                      <p className="font-bold text-brand-black">Babryze Manifesto</p>
                      <p>Manifesto Market, Prague</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">GENERAL INQUIRIES</h3>
                  <p className="text-lg text-brand-gray mb-2">
                    📧 Email: info@babryze.cz
                  </p>
                  <p className="text-lg text-brand-gray mb-2">
                    📱 Phone: +420 XXX XXX XXX
                  </p>
                  <p className="text-lg text-brand-gray">
                    🌐 Web: www.babryze.cz
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4">OPENING HOURS</h3>
                  <p className="text-lg text-brand-gray mb-1">Monday - Friday: 11:00 - 22:00</p>
                  <p className="text-lg text-brand-gray">Saturday - Sunday: 12:00 - 23:00</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-8">SEND US A MESSAGE</h2>

              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-100 text-green-800 border border-green-300"
                >
                  Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
                </motion.div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-lg font-bold mb-2">
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-4 py-3 border-2 border-brand-gray focus:border-brand-black outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1 text-red-600 text-sm">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-lg font-bold mb-2">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className="w-full px-4 py-3 border-2 border-brand-gray focus:border-brand-black outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1 text-red-600 text-sm">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-lg font-bold mb-2">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className="w-full px-4 py-3 border-2 border-brand-gray focus:border-brand-black outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="location" className="block text-lg font-bold mb-2">
                    Preferred Location
                  </label>
                  <select
                    id="location"
                    {...register("location")}
                    className="w-full px-4 py-3 border-2 border-brand-gray focus:border-brand-black outline-none transition-colors bg-white"
                  >
                    <option value="">Select a location</option>
                    <option value="nove-mesto">Nové město</option>
                    <option value="vinohrady">Vinohrady</option>
                    <option value="manifesto">Manifesto</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-lg font-bold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    {...register("message", { required: "Message is required" })}
                    className="w-full px-4 py-3 border-2 border-brand-gray focus:border-brand-black outline-none transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-red-600 text-sm">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-brand-black text-brand-white hover:bg-brand-gray transition-colors duration-300 text-lg font-bold"
                >
                  SEND MESSAGE
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-brand-gray py-16">
        <div className="container mx-auto px-6 text-center text-brand-white">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">FIND US ON THE MAP</h2>
            <p className="text-xl mb-8">Three convenient locations across Prague</p>
            <div className="aspect-video max-w-4xl mx-auto bg-brand-black/50 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-xl">Interactive map coming soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
