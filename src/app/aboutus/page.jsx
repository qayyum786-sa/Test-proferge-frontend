"use client";

import Header from '../component/Header';
import Footer from '../component/Footer';

import { Handshake, Star, Users, TrendingUp, Briefcase } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full bg-white">
      <Header />

      {/* Hero Section with Background Image */}
      <section
        className="mt-23 relative bg-cover bg-center bg-no-repeat h-[650px] flex items-center"
        style={{ backgroundImage: "url('/slider2.jpg')" }} // Replace with your image path
      >
        <div className="absolute inset-0 bg-black/50"></div> {/* Overlay for readability */}
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 font-[Montserrat]">
            About Proferge Talent Partners
          </h1>
          <p className="text-lg md:text-2xl leading-relaxed font-[Open Sans]">
            Connecting great organizations with great talent across India and the GCC.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto py-16 px-4 space-y-24">

        {/* Who We Are */}
        <section className="relative">
          <div className="absolute -left-8 top-0 w-2 h-20 bg-[#00A7A7] rounded-full"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-6 font-[Montserrat]">Who We Are</h2>
          <div className="bg-[#F7F8FA] p-8 rounded-2xl shadow-lg border border-[#E0E2E8]">
            <p className="text-[#0A2540]/80 leading-relaxed text-lg md:text-xl font-[Open Sans]">
              <span className="text-[#00A7A7] font-semibold">Proferge Talent Partners</span> is a professional staffing and recruitment firm built on the belief that great organizations are powered by great people. 
              We bridge the gap between talent and opportunity — with integrity, precision, and a deep understanding of business needs. 
              Our mission is to create value through trusted partnerships — helping companies build capable teams and helping professionals find roles where they can thrive.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-[#0A2540] hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-[#0A2540] rounded-full flex items-center justify-center mr-4">
                <span className="text-[#F7F8FA] font-bold text-xl font-[Montserrat]">M</span>
              </div>
              <h3 className="text-2xl font-semibold text-[#0A2540] font-[Montserrat]">Our Mission</h3>
            </div>
            <p className="text-[#0A2540]/80 leading-relaxed font-[Open Sans]">
              To connect organizations with the right talent and empower professionals with opportunities that shape meaningful careers.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-[#00A7A7] hover:shadow-xl transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-[#00A7A7] rounded-full flex items-center justify-center mr-4">
                <span className="text-[#F7F8FA] font-bold text-xl font-[Montserrat]">V</span>
              </div>
              <h3 className="text-2xl font-semibold text-[#00A7A7] font-[Montserrat]">Our Vision</h3>
            </div>
            <p className="text-[#0A2540]/80 leading-relaxed font-[Open Sans]">
              To be recognized as a trusted talent partner known for professionalism, reliability, and impact across India and the GCC.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="bg-[#0A2540] text-[#F7F8FA] p-10 rounded-3xl shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center font-[Montserrat]">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Integrity", desc: "We act with transparency and fairness in every engagement.", icon: <Handshake className="w-8 h-8" /> },
              { title: "Excellence", desc: "We deliver quality outcomes through disciplined processes.", icon: <Star className="w-8 h-8" /> },
              { title: "Partnership", desc: "We grow by understanding and supporting both clients and candidates.", icon: <Users className="w-8 h-8" /> },
              { title: "Progress", desc: "We continuously evolve with changing business needs and workforce trends.", icon: <TrendingUp className="w-8 h-8" /> }
            ].map((value, index) => (
              <div key={index} className="bg-[#F7F8FA]/10 backdrop-blur-sm p-6 rounded-xl border border-[#F7F8FA]/20 hover:bg-[#F7F8FA]/20 transition-all duration-300">
                <div className="mb-3">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2 font-[Montserrat]">{value.title}</h3>
                <p className="text-[#F7F8FA]/90 leading-relaxed font-[Open Sans]">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Insight (full-bleed white background) */}
        <section className="relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#00A7A7]/10 rounded-full"></div>
          <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-[#0A2540]/10 rounded-full"></div>

          {/* Full-bleed background */}
          <div className="w-full bg-white">
            <div className="max-w-7xl mx-auto relative p-10 rounded-2xl shadow-lg border border-[#E0E2E8] px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-6 font-[Montserrat]">Leadership Insight</h2>
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <p className="text-[#0A2540]/80 leading-relaxed text-lg font-[Open Sans]">
                    Led by professionals with <span className="text-[#00A7A7] font-semibold">over a decade of corporate experience</span> in managing and developing high-performing teams,
                    Proferge Talent Partners brings practical expertise and a deep understanding of people dynamics to every client engagement.
                  </p>
                  <div className="mt-6 p-4 bg-[#F7F8FA] rounded-lg border-l-4 border-[#0A2540]">
                    <p className="text-[#0A2540]/80 italic font-[Open Sans]">
                      "We don't just fill positions—we build relationships and create lasting impact through strategic talent partnerships."
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-1/3 flex justify-center">
                  <div className="w-48 h-48 bg-[#0A2540] rounded-full flex items-center justify-center shadow-2xl">
                    <Briefcase className="w-20 h-20 text-[#F7F8FA]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proferge Promise */}
        <section className="bg-[#0A2540] text-[#F7F8FA] p-12 rounded-3xl shadow-2xl text-center transform hover:scale-[1.02] transition-transform duration-300">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-[Montserrat]">The Proferge Promise</h2>
            <p className="text-lg md:text-xl leading-relaxed mb-6 font-[Open Sans]">
              To simplify hiring, strengthen teams, and help organizations and individuals move forward — together.
            </p>
            <div className="w-20 h-1 bg-[#F7F8FA] mx-auto mb-6"></div>
            <p className="text-[#F7F8FA]/90 text-lg font-[Open Sans]">
              Your success is our commitment. Your growth is our priority.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
