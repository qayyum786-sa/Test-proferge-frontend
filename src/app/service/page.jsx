"use client";

import React from 'react';
import { Users, Target, Handshake } from 'lucide-react';
import Headers from '../component/Header';
import Footer from '../component/Footer';
import Link from 'next/link';

const Expertise = () => {
  const expertiseData = [
    {
      id: 1,
      title: "Staffing Solutions",
      description: "Flexible workforce solutions for today's dynamic business needs. We provide skilled professionals on contract or project basis — enabling companies to stay agile and focused on their core operations.",
      features: [
        "IT & Non-IT Contract Staffing",
        "Project-Based Workforce Deployment",
        "Workforce Management and Onboarding Support"
      ],
      icon: <Users className="w-10 h-10 text-[#F7F8FA]" />,
      bgColor: "bg-[#F7F8FA]",
      borderColor: "border-[#E0E2E8]"
    },
    {
      id: 2,
      title: "Recruitment Services",
      description: "We connect organizations with high-quality permanent talent that drives long-term success. Our team combines industry insight with a structured screening process to identify candidates who align with your organization's goals and culture.",
      features: [
        "Mid to Senior-Level Hiring",
        "Technical & Functional Roles",
        "Leadership & Specialized Recruitment"
      ],
      icon: <Target className="w-10 h-10 text-[#F7F8FA]" />,
      bgColor: "bg-[#F7F8FA]",
      borderColor: "border-[#E0E2E8]"
    },
    {
      id: 3,
      title: "Talent Partnership",
      description: "Beyond staffing — we act as an extended arm of your HR function. From workforce planning to process support, our partnership model ensures consistent delivery, lower attrition, and enhanced productivity.",
      features: [
        "HR Support & Process Management",
        "Payroll Coordination & Vendor Support",
        "Custom Hiring Solutions for Startups & Enterprises"
      ],
      icon: <Handshake className="w-10 h-10 text-[#F7F8FA]" />,
      bgColor: "bg-[#F7F8FA]",
      borderColor: "border-[#E0E2E8]"
    }
  ];

  return (
    <div className="w-full bg-white">
      <Headers />

      {/* Hero Section */}
      <section
        className="mt-23 relative bg-cover bg-center bg-no-repeat h-[650px] flex items-center"
        style={{ backgroundImage: "url('/service.jpg')" }} // Place hero-expertise.jpg inside /public folder
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 font-[Montserrat]">
            Our Expertise
          </h1>
          <p className="text-lg md:text-2xl leading-relaxed font-[Open Sans]">
            Delivering staffing and recruitment solutions that combine speed, accuracy, and professionalism.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20 bg-white">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
              OUR SERVICES
            </span>
          </div>
          <h1 className="text-5xl font-bold text-[#0A2540] mb-6 font-[Montserrat]">
            Our Expertise
          </h1>
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-xl text-[#0A2540]/80 leading-relaxed font-[Open Sans]">
              At <span className="font-semibold text-[#00A7A7]">Proferge Talent Partners</span>, we deliver staffing and recruitment solutions that combine speed, accuracy, and professionalism.
            </p>
            <p className="text-lg text-[#0A2540]/70 font-[Open Sans]">
              Our approach is built on process excellence and a strong understanding of what businesses and candidates truly need.
            </p>
          </div>
        </div>

        {/* Expertise Sections */}
        <div className="space-y-12">
          {expertiseData.map((item) => (
            <div 
              key={item.id}
              className={`relative ${item.bgColor} rounded-3xl p-8 border-2 ${item.borderColor} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
                <span className="text-lg font-bold text-[#00A7A7] font-[Montserrat]">
                  {item.id}
                </span>
              </div>

              <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-[#0A2540] flex items-center justify-center shadow-lg">
                    {item.icon}
                  </div>
                </div>

                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">
                    {item.title}
                  </h2>
                  <p className="text-lg text-[#0A2540]/80 mb-6 leading-relaxed font-[Open Sans]">
                    {item.description}
                  </p>
                  
                  <div className="bg-white rounded-xl p-6 border border-[#E0E2E8]">
                    <p className="font-semibold text-[#0A2540] mb-3 text-lg font-[Open Sans]">
                      {item.id === 3 ? "Include:" : item.id === 2 ? "Specialize In:" : "Support:"}
                    </p>
                    <ul className="space-y-3">
                      {item.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <div className="w-2 h-2 rounded-full bg-[#00A7A7] mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-[#0A2540]/80 font-[Open Sans]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA & Stats Section */}
        <div className="mt-20 text-center">
          <div className="bg-[#0A2540] rounded-3xl p-12 text-[#F7F8FA] shadow-2xl">
            <h3 className="text-3xl font-bold mb-4 font-[Montserrat]">Ready to Build Your Dream Team?</h3>
            <p className="text-xl mb-8 text-[#F7F8FA]/80 max-w-2xl mx-auto font-[Open Sans]">
              Let's collaborate to find the perfect talent that drives your business forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contactus" className="bg-[#F7F8FA] text-[#0A2540] px-8 py-4 rounded-xl font-semibold hover:bg-[#E0E2E8] transform hover:scale-105 transition-all duration-300 shadow-lg font-[Open Sans]">
                Hire Talent
              </Link>
              <Link href="/contactus" className="bg-transparent border-2 border-[#F7F8FA] text-[#F7F8FA] px-8 py-4 rounded-xl font-semibold hover:bg-[#F7F8FA]/10 transform hover:scale-105 transition-all duration-300 font-[Open Sans]">
                Partner With Us
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              { number: "100+", label: "Successful Placements" },
              { number: "50+", label: "Happy Clients" },
              { number: "95%", label: "Client Satisfaction" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-lg border border-[#E0E2E8]">
                <div className="text-3xl font-bold text-[#00A7A7] mb-2 font-[Montserrat]">{stat.number}</div>
                <div className="text-[#0A2540]/80 font-medium font-[Open Sans]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Expertise;
