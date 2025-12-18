"use client";

import { useState, useEffect, useMemo } from 'react';
import Headers from "../component/Header";
import Footer from "../component/Footer";
import Link from "next/link";
import { Building2, Target, Users, Lock, Upload, Sparkles, Briefcase, Rocket, Laptop, Phone, DollarSign, Settings, User, MapPin, ChevronRight, Star, Award, Clock, CheckCircle } from "lucide-react";

export default function JobSeekers() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.proferge.com';

  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        console.log('Fetching jobs from:', `${API_URL}/api/jobs/public`);
        const res = await fetch(`${API_URL}/api/jobs/public`);
        const responseData = await res.json();
        console.log('Public Jobs Response:', responseData);
        if (!res.ok) {
          throw new Error(responseData.error || 'Failed to fetch jobs');
        }
        // Handle both array and { jobs: array } responses
        const jobsArray = Array.isArray(responseData) ? responseData : responseData.jobs || [];
        if (!Array.isArray(jobsArray)) {
          console.error('Expected array, got:', responseData);
          throw new Error('Invalid response format from server');
        }
        setJobs(jobsArray);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, [API_URL]);

  const benefits = [
    {
      icon: <Building2 className="w-10 h-10 text-white" />,
      title: "Trusted Employers",
      description: "We work only with reputable organizations that invest in their people."
    },
    {
      icon: <Target className="w-10 h-10 text-white" />,
      title: "Career Fit",
      description: "We match your skills with roles that align to your strengths and goals."
    },
    {
      icon: <Users className="w-10 h-10 text-white" />,
      title: "Guided Process",
      description: "Our recruiters support you through every step — from application to onboarding."
    },
    {
      icon: <Lock className="w-10 h-10 text-white" />,
      title: "Confidentiality",
      description: "Your information is handled with the utmost professionalism."
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Share Your Resume",
      description: "Upload your latest CV with your preferred job type and location.",
      icon: <Upload className="w-8 h-8 text-[#00A7A7]" />
    },
    {
      number: "02",
      title: "Get Matched",
      description: "Our team reviews your profile and connects you to suitable openings.",
      icon: <Sparkles className="w-8 h-8 text-[#00A7A7]" />
    },
    {
      number: "03",
      title: "Interview Support",
      description: "We guide you through company expectations and interview preparation.",
      icon: <Briefcase className="w-8 h-8 text-[#00A7A7]" />
    },
    {
      number: "04",
      title: "Join with Confidence",
      description: "Start your new role knowing you're the right fit.",
      icon: <Rocket className="w-8 h-8 text-[#00A7A7]" />
    }
  ];

  const jobCategories = [
    {
      title: "Technology & IT",
      count: "24",
      icon: <Laptop className="w-8 h-8 text-[#F7F8FA]" />,
      gradient: "from-[#00A7A7] to-[#0A2540]"
    },
    {
      title: "Customer Service",
      count: "18",
      icon: <Phone className="w-8 h-8 text-[#F7F8FA]" />,
      gradient: "from-[#008080] to-[#00A7A7]"
    },
    {
      title: "Operations",
      count: "15",
      icon: <Settings className="w-8 h-8 text-[#F7F8FA]" />,
      gradient: "from-[#0A2540] to-[#008080]"
    },
    {
      title: "Finance",
      count: "12",
      icon: <DollarSign className="w-8 h-8 text-[#F7F8FA]" />,
      gradient: "from-[#00A7A7] to-[#008080]"
    }
  ];

  const getTypeColor = (type) => {
    const colors = {
      'full-time': 'bg-[#00A7A7]/20 text-[#00A7A7]',
      'part-time': 'bg-[#008080]/20 text-[#008080]',
      'contract': 'bg-[#0A2540]/20 text-[#0A2540]',
      'remote': 'bg-[#F7F8FA] text-[#00A7A7]',
    };
    return colors[type] || 'bg-[#E0E2E8] text-[#0A2540]';
  };

  const getTextPreview = (text, limit = 30) => {
    if (!text) return { text: '', isTruncated: false };
    const words = text.trim().split(/\s+/);
    const isTruncated = words.length > limit;
    return {
      text: isTruncated ? `${words.slice(0, limit).join(' ')}...` : text,
      isTruncated
    };
  };

  const getJobIdentifier = (job) => job?.slug || job?.job_slug || job?.id || '';

  const getJobDateValue = (job) => {
    const dateValue = job?.created_at || job?.createdAt || job?.updated_at || job?.updatedAt || job?.createdOn || job?.created_on;
    return dateValue ? new Date(dateValue).getTime() : 0;
  };

  const sortedJobs = useMemo(() => {
    return [...jobs].sort((a, b) => getJobDateValue(b) - getJobDateValue(a));
  }, [jobs]);

  const latestJobs = sortedJobs.slice(0, 6);
  const hasMoreJobs = sortedJobs.length > 6;

  const getJobDetailHref = (job) => `/jobseekers/${getJobIdentifier(job)}`;
  const getJobApplyHref = (job) => `/getstarted?jobId=${encodeURIComponent(getJobIdentifier(job))}`;

  return (
    <div className="w-full bg-white">
      <Headers />
      
      {/* Hero Section with Background Image */}
      <section className="mt-23 relative min-h-[650px] flex items-center justify-center overflow-hidden bg-[#0A2540]">
        {/* Background Image with Overlay */}
        <div 
          className="mt absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/seekers.jpg')",
          }}
        >
          {/* <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540] via-[#0A2540]/90 to-[#0A2540]/80"></div> */}
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00A7A7] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#00A7A7] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-[#00A7A7] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

        {/* Hero Content */}
        <div className="relative bg-black/50 rounded-xl px-10 py-5 max-w-6xl mx-auto py-10 text-center text-[#F7F8FA] z-10">
         
          
       
          
          <p className="text-xl md:text-2xl max-w-3xl mx-auto m text-[#F7F8FA]/90 leading-relaxed font-[Open Sans]">
            Discover opportunities that align with your skills, ambitions, and lifestyle. 
            Let us guide you to your next career milestone.
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-12">
            <div className="text-center">
            <div className="text-3xl font-bold text-[#00A7A7] font-[Montserrat]">
  {jobs.length}
</div>
              <div className="text-[#F7F8FA]/80 text-sm font-[Open Sans]">Jobs Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#00A7A7] font-[Montserrat]">95%</div>
              <div className="text-[#F7F8FA]/80 text-sm font-[Open Sans]">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#00A7A7] font-[Montserrat]">48h</div>
              <div className="text-[#F7F8FA]/80 text-sm font-[Open Sans]">Avg Response</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link 
              href="#job-openings" 
              className="group bg-[#00A7A7] text-[#F7F8FA] px-8 py-4 rounded-2xl font-semibold hover:bg-[#008080] transform hover:scale-105 transition-all duration-300 shadow-2xl shadow-[#00A7A7]/30 flex items-center justify-center space-x-3 font-[Open Sans]"
            >
              <Briefcase className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Browse Jobs</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              href="/getstarted" 
              className="group bg-transparent border-2 border-[#F7F8FA] text-[#F7F8FA] px-8 py-4 rounded-2xl font-semibold hover:bg-[#F7F8FA] hover:text-[#0A2540] transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 font-[Open Sans]"
            >
              <Upload className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Upload Resume</span>
            </Link>
          </div>

          {/* Scroll Indicator */}
          {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-[#F7F8FA]/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-[#00A7A7] rounded-full mt-2 animate-pulse"></div>
            </div>
          </div> */}
        </div>
      </section>

      <main className="max-w-7xl mx-auto py-20 px-4 space-y-20">
        {/* Why Apply Through Us */}
        <section className="relative">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
                WHY CHOOSE US
              </span>
            </div>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">Why Apply Through Us</h2>
            <p className="text-lg text-[#0A2540]/80 max-w-2xl mx-auto font-[Open Sans]">
              Experience the difference of working with a recruitment partner who truly cares about your career success
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 shadow-xl border border-[#E0E2E8] hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00A7A7]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00A7A7] to-[#008a8a] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A2540] mb-3 font-[Montserrat]">{benefit.title}</h3>
                  <p className="text-[#0A2540]/80 leading-relaxed font-[Open Sans]">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Job Openings */}
        <section id="job-openings" className="bg-gradient-to-br from-[#F7F8FA] to-white rounded-3xl p-12 shadow-xl border border-[#E0E2E8]">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Award className="w-5 h-5 text-[#00A7A7]" />
              <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
                CURRENT OPENINGS
              </span>
            </div>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">Featured Job Opportunities</h2>
            <p className="text-lg text-[#0A2540]/80 font-[Open Sans]">Explore our latest job opportunities and apply today</p>
          </div>
          
          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6 font-[Open Sans] text-center">
              {error}
            </div>
          )}
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-[#00A7A7] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-[#0A2540] mt-4 font-[Open Sans]">Loading exciting opportunities...</p>
            </div>
          ) : sortedJobs.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="w-16 h-16 mx-auto mb-4 text-[#00A7A7]" />
              <h3 className="text-xl font-semibold text-[#0A2540] mb-2 font-[Montserrat]">No Jobs Available Right Now</h3>
              <p className="text-[#0A2540]/80 font-[Open Sans]">Check back soon for new opportunities!</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ gridAutoRows: '1fr' }}>
                {latestJobs.map((job) => {
                  const descriptionPreview = getTextPreview(job.description);
                  const skillsPreview = getTextPreview(job.recommended_skills);
                  const hasSkills = Boolean(job.recommended_skills);
                  const showReadMore = descriptionPreview.isTruncated || (hasSkills && skillsPreview.isTruncated);
                  const jobKey = getJobIdentifier(job) || job.id;

                  return (
                    <div 
                      key={jobKey}
                      className="bg-white rounded-3xl p-6 shadow-lg border border-[#E0E2E8] hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group flex flex-col h-full min-h-[380px]"
                    >
                      <div className="flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-lg font-bold text-[#0A2540] font-[Montserrat] group-hover:text-[#00A7A7] transition-colors">{job.title}</h3>
                          <Sparkles className="w-5 h-5 text-[#00A7A7] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-[#0A2540]/80 text-sm mb-3 font-[Open Sans]">{descriptionPreview.text}</p>
                        <div className="min-h-[48px] mb-3">
                          {hasSkills && (
                            <p className="text-[#0A2540]/80 text-sm font-[Open Sans]">
                              <span className="font-semibold">Skills:</span> {skillsPreview.text}
                            </p>
                          )}
                        </div>
                        {showReadMore && (
                          <Link
                            href={getJobDetailHref(job)}
                            className="inline-flex items-center w-fit text-[#00A7A7] text-sm font-semibold font-[Open Sans] hover:underline"
                          >
                            <span>Read More</span>
                            <ChevronRight className="w-3 h-3 ml-1" />
                          </Link>
                        )}
                        <div className="flex flex-wrap gap-2 mt-4">
                          {job.type && (
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold font-[Open Sans] ${getTypeColor(job.type)}`}>
                              <Briefcase className="w-3 h-3 inline mr-1" />
                              {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
                            </span>
                          )}
                          {job.location && (
                            <span className="bg-[#F7F8FA] text-[#0A2540] px-3 py-1 rounded-full text-xs font-semibold font-[Open Sans]">
                              <MapPin className="w-3 h-3 inline mr-1" />
                              {job.location}
                            </span>
                          )}
                          {job.salary && (
                            <span className="bg-[#F7F8FA] text-[#0A2540] px-3 py-1 rounded-full text-xs font-semibold font-[Open Sans]">
                              <DollarSign className="w-3 h-3 inline mr-1" />
                              {job.salary}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 mt-6">
                        <Link
                          href={getJobDetailHref(job)}
                          className="flex-1 bg-transparent border-2 border-[#00A7A7] text-[#00A7A7] px-6 py-3 rounded-xl font-semibold hover:bg-[#00A7A7] hover:text-[#F7F8FA] transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]"
                        >
                          <span>View Details</span>
                          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                          href={getJobApplyHref(job)}
                          className="flex-1 bg-gradient-to-r from-[#00A7A7] to-[#008080] text-[#F7F8FA] px-6 py-3 rounded-xl font-semibold hover:from-[#008080] hover:to-[#006666] transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]"
                        >
                          <span>Apply Now</span>
                          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
              {hasMoreJobs && (
                <div className="flex justify-center mt-8">
                  <Link
                    href="/jobseekers/all"
                    className="px-8 py-3 rounded-xl font-semibold bg-[#0A2540] text-[#F7F8FA] hover:bg-[#00A7A7] transition-all duration-300 font-[Open Sans] shadow-lg"
                  >
                    View all
                  </Link>
                </div>
              )}
            </>
          )}
        </section>

        {/* Job Categories */}
        <section className="bg-gradient-to-br from-[#0A2540] to-[#1a365d] rounded-3xl p-12 text-[#F7F8FA]">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Target className="w-5 h-5 text-[#00A7A7]" />
              <span className="text-sm font-semibold text-[#F7F8FA] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
                EXPLORE CATEGORIES
              </span>
            </div>
            <h2 className="text-4xl font-bold mb-4 font-[Montserrat]">Find Your Perfect Role</h2>
            <p className="text-lg text-[#F7F8FA]/80 font-[Open Sans]">Discover opportunities across various industries and domains</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {jobCategories.map((category, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 text-center hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 group border border-white/10"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 font-[Montserrat]">{category.title}</h3>
                <p className="text-[#F7F8FA]/80 font-[Open Sans]">{category.count} Open Positions</p>
                <div className="mt-4 w-0 h-0.5 bg-[#00A7A7] group-hover:w-full transition-all duration-500 mx-auto"></div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="relative">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
                PROCESS
              </span>
            </div>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">How It Works</h2>
            <p className="text-lg text-[#0A2540]/80 font-[Open Sans]">Your journey to a new career starts here</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div 
                key={index}
                className="relative bg-white rounded-3xl p-8 shadow-xl border border-[#E0E2E8] hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 group"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-[#00A7A7] to-[#008080] rounded-full flex items-center justify-center text-[#F7F8FA] font-bold text-lg shadow-lg font-[Montserrat] group-hover:scale-110 transition-transform duration-300">
                  {step.number}
                </div>
                <div className="w-16 h-16 rounded-2xl bg-[#00A7A7]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0A2540] mb-3 font-[Montserrat]">{step.title}</h3>
                <p className="text-[#0A2540]/80 leading-relaxed font-[Open Sans]">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Success Stories */}
        <section className="bg-gradient-to-br from-[#F7F8FA] to-white rounded-3xl p-12 shadow-xl border border-[#E0E2E8]">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Star className="w-5 h-5 text-[#00A7A7]" />
              <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
                SUCCESS STORIES
              </span>
            </div>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4 font-[Montserrat]">Hear From Our Candidates</h2>
            <p className="text-lg text-[#0A2540]/80 font-[Open Sans]">Real people, real success stories</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Proferge helped me transition from customer service to a team lead role. The guidance was exceptional!",
                name: "Sarah M.",
                role: "Team Lead, BPO",
                avatar: <User className="w-10 h-10 text-[#00A7A7]" />,
                rating: 5
              },
              {
                quote: "Within 2 weeks of submitting my resume, I had 3 interviews and landed my ideal tech role.",
                name: "Raj K.",
                role: "Software Developer",
                avatar: <User className="w-10 h-10 text-[#00A7A7]" />,
                rating: 5
              },
              {
                quote: "The personalized support throughout the interview process made all the difference.",
                name: "Priya S.",
                role: "Operations Manager",
                avatar: <User className="w-10 h-10 text-[#00A7A7]" />,
                rating: 5
              }
            ].map((story, index) => (
              <div key={index} className="bg-white rounded-3xl p-6 shadow-lg border border-[#E0E2E8] hover:shadow-xl transition-all duration-300 group">
                <div className="text-[#00A7A7] text-lg mb-4 flex">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-[#0A2540]/80 italic mb-4 font-[Open Sans] leading-relaxed">&ldquo;{story.quote}&rdquo;</p>
                <div className="flex items-center space-x-3 border-t border-[#E0E2E8] pt-4">
                  <div className="w-12 h-12 rounded-full bg-[#00A7A7]/10 flex items-center justify-center">
                    {story.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0A2540] font-[Montserrat]">{story.name}</p>
                    <p className="text-[#0A2540]/80 text-sm font-[Open Sans]">{story.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Clock className="w-8 h-8 text-[#00A7A7]" />, value: "24-48h", label: "Average Response Time" },
            { icon: <CheckCircle className="w-8 h-8 text-[#00A7A7]" />, value: "85%", label: "Interview Success Rate" },
            { icon: <Users className="w-8 h-8 text-[#00A7A7]" />, value: "25+", label: "Candidates Placed" }
          ].map((stat, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-xl border border-[#E0E2E8] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center group">
              <div className="w-16 h-16 rounded-2xl bg-[#00A7A7]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-[#00A7A7] mb-2 font-[Montserrat]">{stat.value}</div>
              <div className="text-[#0A2540]/80 font-medium font-[Open Sans]">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Final CTA */}
        <section className="text-center bg-gradient-to-r from-[#0a2141] to-[#0a2146] rounded-3xl p-12 text-[#F7F8FA] shadow-2xl">
          <h2 className="text-3xl font-bold mb-6 font-[Montserrat]">Ready to Start Your Journey?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto font-[Open Sans]">
            Take the first step towards your dream career. Browse opportunities or submit your resume for personalized matching.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#job-openings" className="bg-[#F7F8FA] text-[#0A2540] px-8 py-4 rounded-xl font-semibold hover:bg-[#E0E2E8] transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 font-[Open Sans]">
              <Briefcase className="w-5 h-5" />
              <span>View All Openings</span>
            </Link>
            <Link href="/getstarted" className="bg-transparent border-2 border-[#F7F8FA] text-[#F7F8FA] px-8 py-4 rounded-xl font-semibold hover:bg-[#F7F8FA] hover:text-[#0A2540] transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 font-[Open Sans]">
              <Upload className="w-5 h-5" />
              <span>Submit Your Resume</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}