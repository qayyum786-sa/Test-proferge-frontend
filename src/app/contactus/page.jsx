"use client";

import { useState } from "react";
import Head from "next/head";
import Headers from "../component/Header";
import Footer from "../component/Footer";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, Calendar, Clock, Users } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiry: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (formData.phone && !phoneRegex.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setStatus({ type: "error", message: "Please fix the errors above." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("https://api.proferge.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ type: "success", message: "Message sent successfully! We'll get back to you within 24 hours." });
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          inquiry: "",
          message: "",
        });
        setErrors({});
      } else {
        setStatus({ type: "error", message: data.error || "Failed to send message. Please try again." });
      }
    } catch (err) {
      setStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white">
      <Head>
        <title>Contact Us - Proferge Talent Partners</title>
        <meta
          name="description"
          content="Get in touch with Proferge Talent Partners for hiring, job opportunities, or partnerships. Reach us via email, phone, or our offices in Hyderabad and Dubai."
        />
        <meta name="keywords" content="recruitment, hiring, jobs, talent acquisition, Hyderabad, Dubai" />
      </Head>

      <Headers />

      <main className="max-w-7xl mx-auto mt-10 py-20 px-4 space-y-20">
        {/* Header Section */}
        <section className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
              GET IN TOUCH
            </span>
          </div>
          <h1 className="text-5xl font-bold text-[#0A2540] mb-6 font-[Montserrat]">
            Let&apos;s Start a Conversation
          </h1>
          <p className="text-xl text-[#0A2540]/80 leading-relaxed font-[Open Sans]">
            Ready to find your next great hire or take the next step in your
            career? We&apos;re here to help you achieve your goals.
          </p>
        </section>

        {/* Contact Information & Form */}
        <section className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-[#0A2540] mb-8 font-[Montserrat]">
                Contact Information
              </h2>

              {/* Detailed Contact Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#00A7A7]/20 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#00A7A7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A2540] font-[Montserrat]">
                      Email Us
                    </h3>
                    <Link
                      href="mailto:contact@proferge.com"
                      className="text-[#00A7A7] hover:text-[#008080] font-medium font-[Open Sans]"
                    >
                      contact@proferge.com
                    </Link>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#00A7A7]/20 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#00A7A7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A2540] font-[Montserrat]">
                      Call Us
                    </h3>
                    <Link
                      href="tel:+917386751113"
                      className="text-[#00A7A7] hover:text-[#008080] font-medium font-[Open Sans] block"
                    >
                      +91 738-675-1113 (India)
                    </Link>
                    <Link
                      href="tel:+971553048692"
                      className="text-[#00A7A7] hover:text-[#008080] font-medium font-[Open Sans] block"
                    >
                      +971 52-515-7308 (UAE)
                    </Link>
                    <Link
                      href="tel:+17736919774"
                      className="text-[#00A7A7] hover:text-[#008080] font-medium font-[Open Sans] block"
                    >
                      +1-773-691-9774 (USA)
                    </Link>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#00A7A7]/20 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#00A7A7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A2540] font-[Montserrat]">
                      Office Locations
                    </h3>
                    <p className="text-[#0A2540]/80 font-[Open Sans]">
                      Hyderabad, India <br />
                      Dubai, UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#00A7A7]/20 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-[#00A7A7]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0A2540] font-[Montserrat]">
                      Business Hours
                    </h3>
                    <p className="text-[#0A2540]/80 font-[Open Sans]">
                      Mon - Fri: 9:00 AM - 6:00 PM <br />
                      Sat: 10:00 AM - 2:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="bg-[#F7F8FA] rounded-2xl p-8 border border-[#E0E2E8]">
              <h3 className="text-xl font-bold text-[#0A2540] mb-6 font-[Montserrat]">
                Why Choose Proferge?
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-xl border border-[#E0E2E8]">
                  <Users className="w-8 h-8 mx-auto mb-2 text-[#00A7A7]" />
                  <p className="text-2xl font-bold text-[#0A2540] font-[Montserrat]">500+</p>
                  <p className="text-sm text-[#0A2540]/80 font-[Open Sans]">Successful Placements</p>
                </div>
                <div className="text-center p-4 bg-white rounded-xl border border-[#E0E2E8]">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-[#00A7A7]" />
                  <p className="text-2xl font-bold text-[#0A2540] font-[Montserrat]">24h</p>
                  <p className="text-sm text-[#0A2540]/80 font-[Open Sans]">Average Response Time</p>
                </div>
              </div>
            </div>

            {/* Map/Location Placeholder */}
            <div className="bg-[#F7F8FA] rounded-2xl p-8 border border-[#E0E2E8]">
              <h3 className="text-xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">
                Our Presence
              </h3>
              <div className="bg-white rounded-xl p-6 border border-[#E0E2E8]">
                <div className="bg-gradient-to-br from-[#00A7A7]/10 to-[#0A2540]/10 rounded-lg h-48 flex items-center justify-center text-[#0A2540]/80">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 mx-auto mb-3 text-[#00A7A7]" />
                    <p className="font-[Open Sans] font-semibold">Global Reach, Local Expertise</p>
                    <p className="text-sm text-[#0A2540]/80 font-[Open Sans] mt-2">
                      Hyderabad & Dubai Offices
                    </p>
                    <p className="text-xs text-[#0A2540]/60 font-[Open Sans]">
                      Serving clients across India, UAE, and Middle East
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl border border-[#E0E2E8] p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[#0A2540] mb-2 font-[Montserrat]">
                Send Us a Message
              </h2>
              <p className="text-[#0A2540]/80 font-[Open Sans]">
                We typically respond within 24 hours
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-2 font-[Open Sans]">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border rounded-xl p-4 focus:ring-2 focus:ring-[#00A7A7] focus:border-transparent transition-all duration-300 font-[Open Sans] ${
                      errors.name ? "border-red-500" : "border-[#E0E2E8]"
                    }`}
                    placeholder="Your Full Name"
                    required
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1 font-[Open Sans]">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-2 font-[Open Sans]">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full border border-[#E0E2E8] rounded-xl p-4 focus:ring-2 focus:ring-[#00A7A7] focus:border-transparent transition-all duration-300 font-[Open Sans]"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-2 font-[Open Sans]">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full border rounded-xl p-4 focus:ring-2 focus:ring-[#00A7A7] focus:border-transparent transition-all duration-300 font-[Open Sans] ${
                      errors.email ? "border-red-500" : "border-[#E0E2E8]"
                    }`}
                    placeholder="your.email@example.com"
                    required
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 font-[Open Sans]">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0A2540] mb-2 font-[Open Sans]">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full border rounded-xl p-4 focus:ring-2 focus:ring-[#00A7A7] focus:border-transparent transition-all duration-300 font-[Open Sans] ${
                      errors.phone ? "border-red-500" : "border-[#E0E2E8]"
                    }`}
                    placeholder="+91 XXX XXX XXXX"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 font-[Open Sans]">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0A2540] mb-2 font-[Open Sans]">
                  Inquiry Type
                </label>
                <select
                  name="inquiry"
                  value={formData.inquiry}
                  onChange={handleChange}
                  className="w-full border border-[#E0E2E8] rounded-xl p-4 focus:ring-2 focus:ring-[#00A7A7] focus:border-transparent transition-all duration-300 font-[Open Sans]"
                >
                  <option value="">Select an option</option>
                  <option value="hiring">I want to hire talent</option>
                  <option value="job-seeking">I&apos;m looking for a job</option>
                  <option value="partnership">Partnership opportunity</option>
                  <option value="consultation">Free consultation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0A2540] mb-2 font-[Open Sans]">
                  Message / Requirement *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full border rounded-xl p-4 focus:ring-2 focus:ring-[#00A7A7] focus:border-transparent transition-all duration-300 h-32 font-[Open Sans] ${
                    errors.message ? "border-red-500" : "border-[#E0E2E8]"
                  }`}
                  placeholder="Tell us about your requirements or how we can help you..."
                  required
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1 font-[Open Sans]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#00A7A7] text-[#F7F8FA] font-semibold py-4 px-6 rounded-xl hover:bg-[#008080] transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 font-[Open Sans] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-[#00A7A7]"
              >
                <Send className="w-5 h-5" />
                <span>{loading ? "Sending..." : "Send Message"}</span>
              </button>

              {status.message && (
                <div
                  className={`text-center mt-4 p-4 rounded-xl font-medium text-sm ${
                    status.type === "success" 
                      ? "text-green-800 bg-green-100 border border-green-200" 
                      : "text-red-800 bg-red-100 border border-red-200"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <p className="text-center text-[#0A2540]/80 text-sm font-[Open Sans]">
                We respect your privacy and will never share your information. 
                By submitting this form, you agree to our privacy policy.
              </p>
            </form>
          </div>
        </section>

        {/* Quick Response Section */}
        <section className="bg-[#0A2540] rounded-3xl p-12 text-[#F7F8FA] text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 font-[Montserrat]">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl mb-8 text-[#F7F8FA]/80 font-[Open Sans]">
              For urgent hiring needs or time-sensitive opportunities, reach out
              directly to our team leads. We&apos;re here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="tel:+917386751113"
                className="bg-[#00A7A7] text-[#F7F8FA] px-8 py-4 rounded-xl font-semibold hover:bg-[#008080] transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 font-[Open Sans]"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </Link>
              <Link
                href="/getstarted"
                className="bg-transparent border-2 border-[#F7F8FA] text-[#F7F8FA] px-8 py-4 rounded-xl font-semibold hover:bg-[#F7F8FA] hover:text-[#0A2540] transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]"
              >
                <Calendar className="w-5 h-5" />
                <span>Schedule a Call</span>
              </Link>
              <Link
                href="https://calendly.com/proferge/consultation"
                className="bg-[#F7F8FA] text-[#0A2540] px-8 py-4 rounded-xl font-semibold hover:bg-[#E0E2E8] transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 font-[Open Sans]"
              >
                <Clock className="w-5 h-5" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Additional Contact Methods */}
        <section className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0A2540] mb-6 font-[Montserrat]">
            Other Ways to Connect
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-2xl p-6 border border-[#E0E2E8] hover:shadow-lg transition-all duration-300">
              <Users className="w-8 h-8 mx-auto mb-4 text-[#00A7A7]" />
              <h3 className="font-semibold text-[#0A2540] mb-2 font-[Montserrat]">LinkedIn</h3>
              <p className="text-[#0A2540]/80 text-sm font-[Open Sans] mb-4">
                Connect with our team and stay updated
              </p>
              <Link href="https://linkedin.com/company/proferge" className="text-[#00A7A7] hover:text-[#008080] font-medium font-[Open Sans]">
                Follow Us →
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#E0E2E8] hover:shadow-lg transition-all duration-300">
              <Mail className="w-8 h-8 mx-auto mb-4 text-[#00A7A7]" />
              <h3 className="font-semibold text-[#0A2540] mb-2 font-[Montserrat]">Careers</h3>
              <p className="text-[#0A2540]/80 text-sm font-[Open Sans] mb-4">
                Looking to join our team?
              </p>
              <Link href="mailto:careers@proferge.com" className="text-[#00A7A7] hover:text-[#008080] font-medium font-[Open Sans]">
               contact@proferge.com
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#E0E2E8] hover:shadow-lg transition-all duration-300">
              <Calendar className="w-8 h-8 mx-auto mb-4 text-[#00A7A7]" />
              <h3 className="font-semibold text-[#0A2540] mb-2 font-[Montserrat]">Partnerships</h3>
              <p className="text-[#0A2540]/80 text-sm font-[Open Sans] mb-4">
                Interested in collaborating?
              </p>
              <Link href="mailto:contact@proferge.com" className="text-[#00A7A7] hover:text-[#008080] font-medium font-[Open Sans]">
                contact@proferge.com
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}