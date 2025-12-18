"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Users, Target, Handshake, Laptop, Phone, Settings, DollarSign, Star, Palette, Zap, Globe, Building2 } from 'lucide-react';
import Header from "../app/component/Header";
import Footer from './component/Footer';

export default function Home() {
  // Slider images
  const slides = [
    "/slider1.jpg", // Replace with your actual images
    "/slider2.jpg",
    "/slider3.jpg"
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000); // 5s per slide
    return () => clearInterval(interval);
  }, [slides.length]);

  // Services
  const services = [
    {
      icon: <Users className="w-10 h-10 text-white" />,
      title: "Staffing Solutions",
      description: "Reliable contract and workforce staffing for project-based or short-term needs.",
      bgColor: "bg-[#F7F8FA]"
    },
    {
      icon: <Target className="w-10 h-10 text-white" />,
      title: "Recruitment Services",
      description: "Permanent hiring support for specialized and leadership roles.",
      bgColor: "bg-[#F7F8FA]"
    },
    {
      icon: <Handshake className="w-10 h-10 text-white" />,
      title: "Talent Partnerships",
      description: "End-to-end workforce management solutions designed for agility and scalability.",
      bgColor: "bg-[#F7F8FA]"
    }
  ];

  // Industries
  const industries = [
    { name: "Information Technology & Software", icon: <Laptop className="w-8 h-8 text-[#0A2540]" /> },
    { name: "Customer Experience & BPO", icon: <Phone className="w-8 h-8 text-[#0A2540]" /> },
    { name: "Operations & Support Services", icon: <Settings className="w-8 h-8 text-[#0A2540]" /> },
    { name: "Finance & Shared Services", icon: <DollarSign className="w-8 h-8 text-[#0A2540]" /> }
  ];

  // Benefits
  const benefits = [
    {
      icon: <Star className="w-8 h-8 text-[#0A2540]" />,
      title: "Professional Excellence",
      description: "Backed by years of leadership experience in building and managing high-performing teams."
    },
    {
      icon: <Palette className="w-8 h-8 text-[#0A2540]" />,
      title: "Tailored Approach",
      description: "We understand every business is different — our solutions are designed to fit your goals."
    },
    {
      icon: <Zap className="w-8 h-8 text-[#0A2540]" />,
      title: "Speed with Quality",
      description: "Our screening process ensures you get top candidates, faster."
    },
    {
      icon: <Globe className="w-8 h-8 text-[#0A2540]" />,
      title: "Trusted Network",
      description: "A growing community of professionals and organizations that rely on us to deliver results."
    }
  ];

  return (
    <>
      <Header />

      {/* Hero Section with Slider */}
      <section className="relative h-[90vh] overflow-hidden flex items-center justify-center">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          >
            <img
              src={slide}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Text */}
        <div className="mt-15 relative z-20 text-center text-white bg-black/30 px-10 py-10 rounded-xl max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-[Montserrat]">
            We Connect <span className="text-[#00A7A7]">Great Talent</span> with Great Companies.
          </h1>
          <p className="text-lg md:text-2xl mb-8 leading-relaxed font-[Open Sans]">
            Building trusted partnerships that drive performance and growth across India,GCC and USA.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <Link href="/jobseekers" className="group bg-[#00A7A7] text-white px-6 py-3 rounded-2xl font-semibold hover:bg-[#008080] transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]">
              <span>Find Opportunities</span>
              <Building2 className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contactus" className="group bg-white text-[#0A2540] px-6 py-3 rounded-2xl font-semibold hover:bg-[#E0E2E8] transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]">
              <span>Talk to Our Team</span>
              <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
            <Link href="/contactus" className="group bg-transparent border-2 border-white text-white px-6 py-3 rounded-2xl font-semibold hover:bg-white/10 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]">
              <span>Hire Talent</span>
              <Handshake className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Slider Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === idx ? "bg-[#00A7A7]" : "bg-white/50"}`}
            ></button>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 px-4 bg-[#F7F8FA] relative">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans] inline-block mb-4">ABOUT US</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-[#0A2540] font-[Montserrat]">Who We Are</h2>
          <div className="grid lg:grid-cols-3 gap-8 text-left">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Target className="w-10 h-10 text-[#00A7A7] mb-4" />
              <p className="text-lg text-[#0A2540] leading-relaxed font-[Open Sans]">
                At <span className="font-semibold text-[#00A7A7]">Proferge Talent Partners</span>, we specialize in delivering reliable staffing and recruitment solutions for organizations across India and the GCC.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Handshake className="w-10 h-10 text-[#00A7A7] mb-4" />
              <p className="text-lg text-[#0A2540] leading-relaxed font-[Open Sans]">
                Our focus is simple — to connect the right people with the right opportunities through <span className="font-semibold text-[#00A7A7]">professionalism, precision, and partnership</span>.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Zap className="w-10 h-10 text-[#00A7A7] mb-4" />
              <p className="text-lg text-[#0A2540] leading-relaxed font-[Open Sans]">
                Whether you're an organization looking for skilled talent or a professional seeking your next challenge, we make the hiring process <span className="font-semibold text-[#00A7A7]">seamless, transparent, and efficient</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 px-4 bg-white relative">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans] inline-block mb-4">OUR SERVICES</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-[#0A2540] font-[Montserrat]">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className={`${service.bgColor} rounded-3xl p-8 shadow-lg border border-[#E0E2E8] hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group`}>
                <div className="w-20 h-20 rounded-2xl bg-[#0A2540] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">{service.title}</h3>
                <p className="text-[#0A2540] leading-relaxed font-[Open Sans]">{service.description}</p>
                <div className="mt-6 w-12 h-1 bg-[#00A7A7] rounded-full group-hover:w-20 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-[#F7F8FA] relative">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans] inline-block mb-4">WHY CHOOSE US</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-[#0A2540] font-[Montserrat]">Why Choose Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-[#00A7A7]/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-[#0A2540] mb-3 font-[Montserrat]">{benefit.title}</h3>
                    <p className="text-[#0A2540] leading-relaxed font-[Open Sans]">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans] inline-block mb-4">INDUSTRIES</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-[#0A2540] font-[Montserrat]">Industries We Serve</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-[#F7F8FA] rounded-2xl p-6 border border-[#E0E2E8] hover:border-[#00A7A7] transition-all duration-300 group hover:shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="group-hover:scale-110 transition-transform duration-300">{industry.icon}</div>
                  <span className="text-lg font-semibold text-[#0A2540] font-[Open Sans]">{industry.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-[#0A2540] text-[#F7F8FA]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[{ number: "25+", label: "Hiring Partners" }, { number: "15+", label: "Companies Engaged" },  { number: "95%", label: "Success Rate" }, { number: "48h", label: "Avg Response Time" }].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2 font-[Montserrat]">{stat.number}</div>
                <div className="text-[#F7F8FA]/80 font-medium font-[Open Sans]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 px-4 bg-[#0A2540] text-[#F7F8FA] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-[Montserrat]">Let's Build Your Dream Team</h2>
          <p className="text-xl text-[#F7F8FA]/80 mb-12 max-w-2xl mx-auto font-[Open Sans]">
            Ready to find the perfect talent or take the next step in your career journey?
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/jobseekers" className="group bg-[#00A7A7] text-[#F7F8FA] px-8 py-4 rounded-2xl font-semibold hover:bg-[#008080] transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 font-[Open Sans]">
              <span>Find Opportunities</span>
              <Building2 className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contactus" className="group bg-[#F7F8FA] text-[#0A2540] px-8 py-4 rounded-2xl font-semibold hover:bg-[#E0E2E8] transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 font-[Open Sans]">
              <span>Talk to Our Team</span>
              <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
            <Link href="/contactus" className="group bg-transparent border-2 border-[#F7F8FA] text-[#F7F8FA] px-8 py-4 rounded-2xl font-semibold hover:bg-[#F7F8FA]/10 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]">
              <span>Hire Talent</span>
              <Handshake className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
