"use client";

import Headers from "../component/Header";
import Footer from "../component/Footer";
import { 
  Clipboard, Search, Handshake, Target, Star, Zap, Globe, Shield, Laptop, Phone, DollarSign, Settings, Building2, Users 
} from "lucide-react";
import Link from 'next/link';

export default function Employers() {
  const processSteps = [
    { number: "01", title: "Requirement Analysis", description: "We understand your hiring needs, timelines, and expectations.", icon: <Clipboard className="w-10 h-10 text-[#00A7A7]" /> },
    { number: "02", title: "Sourcing & Screening", description: "Candidates are carefully shortlisted using our structured evaluation model.", icon: <Search className="w-10 h-10 text-[#00A7A7]" /> },
    { number: "03", title: "Interview Coordination", description: "We manage scheduling, feedback, and follow-ups seamlessly.", icon: <Handshake className="w-10 h-10 text-[#00A7A7]" /> },
    { number: "04", title: "Selection & Onboarding", description: "From offer to joining, we ensure a smooth transition for both you and the candidate.", icon: <Target className="w-10 h-10 text-[#00A7A7]" /> }
  ];

  const benefits = [
    { title: "Proven Expertise", description: "Our team combines deep hiring experience with process discipline.", icon: <Star className="w-8 h-8 text-[#00A7A7]" /> },
    { title: "Speed & Quality", description: "Fast turnaround without compromising candidate fit.", icon: <Zap className="w-8 h-8 text-[#00A7A7]" /> },
    { title: "Cross-Industry Coverage", description: "IT, Customer Support, Operations, Finance, and more.", icon: <Globe className="w-8 h-8 text-[#00A7A7]" /> },
    { title: "Integrity-Driven", description: "Transparent communication and commitment to delivery.", icon: <Shield className="w-8 h-8 text-[#00A7A7]" /> }
  ];

  const industries = [
    { name: "Technology & Software Development", icon: <Laptop className="w-8 h-8 text-[#00A7A7]" /> },
    { name: "BPO & Customer Experience", icon: <Phone className="w-8 h-8 text-[#00A7A7]" /> },
    { name: "Banking & Financial Services", icon: <DollarSign className="w-8 h-8 text-[#00A7A7]" /> },
    { name: "Operations, Administration & Support", icon: <Settings className="w-8 h-8 text-[#00A7A7]" /> }
  ];

  return (
    <div className="w-full bg-white">
      <Headers />

      {/* Hero Section with Background Image */}
      <section 
        className="mt-23 relative bg-cover bg-center bg-no-repeat h-[650px] flex items-center"
        style={{ backgroundImage: "url('/employer.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <span className="inline-block mb-4 text-sm font-semibold bg-[#00A7A7]/30 px-4 py-2 rounded-full font-[Open Sans]">
            FOR EMPLOYERS
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 font-[Montserrat]">Find Your Next Great Hire</h1>
          <p className="text-lg md:text-2xl leading-relaxed font-[Open Sans]">
            From contract staffing to full-time recruitment, our solutions are designed to deliver qualified talent — <span className="font-semibold text-[#00A7A7]">fast, efficient, and reliable</span>.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto py-20 px-4 space-y-20">

        {/* Our Process */}
        <section className="relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">Our Process</h2>
            <p className="text-lg text-[#0A2540]/80 max-w-2xl mx-auto font-[Open Sans]">
              A structured approach to ensure we find the perfect match for your organization
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative bg-white rounded-2xl p-8 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#0A2540] rounded-full flex items-center justify-center text-[#F7F8FA] font-bold text-lg shadow-lg font-[Montserrat]">
                  {step.number}
                </div>
                <div className="mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold text-[#0A2540] mb-3 font-[Montserrat]">{step.title}</h3>
                <p className="text-[#0A2540]/80 leading-relaxed font-[Open Sans]">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Partner With Proferge */}
        <section className="bg-[#F7F8FA] rounded-3xl p-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">Why Partner With Proferge</h2>
            <p className="text-lg text-[#0A2540]/80 font-[Open Sans]">Discover what makes us the preferred talent partner for growing businesses</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-[#00A7A7]/20 rounded-2xl flex items-center justify-center">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0A2540] mb-2 font-[Montserrat]">{benefit.title}</h3>
                    <p className="text-[#0A2540]/80 leading-relaxed font-[Open Sans]">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Industries We Support */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">Industries We Support</h2>
            <p className="text-lg text-[#0A2540]/80 font-[Open Sans]">Expert talent solutions across diverse sectors</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <div className="mb-3">{industry.icon}</div>
                <h3 className="font-semibold text-[#0A2540] font-[Montserrat]">{industry.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Client Call-to-Action */}
        <section className="bg-[#0A2540] rounded-3xl p-12 text-[#F7F8FA] text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 font-[Montserrat]">Ready to Hire the Right Talent?</h2>
            <p className="text-xl mb-8 text-[#F7F8FA]/80 font-[Open Sans]">
              Let's discuss your staffing requirements and find your next great team member today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-[#F7F8FA] text-[#0A2540] px-8 py-4 rounded-xl font-semibold hover:bg-[#E0E2E8] transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 font-[Open Sans]">
                <span>Share Your Hiring Need</span>
                <Clipboard className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="bg-transparent border-2 border-[#F7F8FA] text-[#F7F8FA] px-8 py-4 rounded-xl font-semibold hover:bg-[#F7F8FA]/10 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]">
                <span>Talk to a Consultant</span>
                <Users className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#E0E2E8]">
            <div className="text-3xl font-bold text-[#00A7A7] mb-2 font-[Montserrat]">48h</div>
            <div className="text-[#0A2540]/80 font-medium font-[Open Sans]">Average Time to First Shortlist</div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#E0E2E8]">
            <div className="text-3xl font-bold text-[#00A7A7] mb-2 font-[Montserrat]">90%</div>
            <div className="text-[#0A2540]/80 font-medium font-[Open Sans]">Candidate Retention Rate</div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#E0E2E8]">
            <div className="text-3xl font-bold text-[#00A7A7] mb-2 font-[Montserrat]">100+</div>
            <div className="text-[#0A2540]/80 font-medium font-[Open Sans]">Companies Trust Us</div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
