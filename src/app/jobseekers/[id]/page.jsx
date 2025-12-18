"use client";
import { useEffect, useState } from "react";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  DollarSign,
  Calendar,
  Building,
  Clock,
  Users,
  Bookmark,
  ArrowRight,
  Briefcase,
  Award,
  CheckCircle,
  FileText
} from "lucide-react";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch(`https://api.proferge.com/api/jobs/public/${id}`)
      .then(res => res.json())
      .then(data => {
        setJob(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleSaveJob = () => {
    setSaved(!saved);
    // Add your save job logic here
  };

  if (loading) return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#00A7A7] border-t-transparent mx-auto mb-4"></div>
        <p className="text-[#0A2540] text-lg font-open-sans">Loading job details...</p>
      </div>
    </div>
  );

  if (!job) return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center">
      <div className="text-center max-w-md">
        <div className="w-24 h-24 bg-[#0A2540] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Briefcase className="w-12 h-12 text-[#0A2540]" />
        </div>
        <h2 className="text-2xl font-bold text-[#0A2540] mb-3 font-montserrat">Job Not Found</h2>
        <p className="text-[#0A2540] font-open-sans mb-6">The job you're looking for doesn't exist or has been removed.</p>
        <button
          onClick={() => window.history.back()}
          className="bg-[#00A7A7] hover:bg-[#008B8B] text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200 font-montserrat"
        >
          Back to Jobs
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Header />
      <div className=" mt-20 min-h-screen bg-[#F7F8FA] py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-gray-100">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#0A2540] to-[#1a365d] rounded-2xl flex items-center justify-center shadow-lg">
                    <Briefcase className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h1 className="text-4xl lg:text-5xl font-bold text-[#0A2540] font-montserrat">
                        {job.title}
                      </h1>
                      <button
                        onClick={handleSaveJob}
                        className={`p-3 rounded-xl transition-all duration-200 ${saved
                            ? 'bg-[#00A7A7] text-white'
                            : 'bg-[#F7F8FA] text-[#0A2540] hover:bg-[#00A7A7] hover:text-white'
                          }`}
                      >
                        <Bookmark className={`w-6 h-6 ${saved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-3 mb-6">
                      <span className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#0A2540] bg-opacity-5 text-[white] font-medium font-open-sans">
                        <MapPin className="w-5 h-5 text-[white]" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#00A7A7] bg-opacity-10 text-[white] font-medium font-open-sans">
                        <DollarSign className="w-5 h-5 text-[white]" />
                        {job.salary}
                      </span>
                      <span className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#0A2540] bg-opacity-5 text-[white] font-medium font-open-sans">
                        <Calendar className="w-5 h-5" />
                        Posted recently
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/getstarted">
                <button className="flex items-center justify-center gap-3 bg-[#00A7A7] hover:bg-[#008B8B] text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-200 transform hover:scale-105 shadow-lg font-montserrat group">
                  Apply Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Job Description Card */}
              <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-3 h-12 bg-[#00A7A7] rounded-full"></div>
                  <h2 className="text-3xl font-bold text-[#0A2540] font-montserrat">Job Description</h2>
                </div>
                <div className="prose max-w-none">
                  <p className="text-[#0A2540] leading-relaxed text-lg font-open-sans mb-8">
                    {job.description}
                  </p>

                  {/* Key Responsibilities Section */}
                  <div className="mt-8">
                    <h3 className="text-xl font-bold text-[#0A2540] mb-6 font-montserrat flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-[#00A7A7]" />
                      Key Responsibilities
                    </h3>
                    <div className="space-y-4">
                      {[
                        "Develop and maintain web applications",
                        "Collaborate with cross-functional teams",
                        "Write clean and efficient code",
                        "Participate in code reviews"
                      ].map((responsibility, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 rounded-xl bg-[#F7F8FA]">
                          <div className="w-2 h-2 bg-[#00A7A7] rounded-full flex-shrink-0"></div>
                          <span className="text-[#0A2540] font-open-sans">{responsibility}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Requirements Card */}
              <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
                <h3 className="text-2xl font-bold text-[#0A2540] mb-6 font-montserrat">Requirements</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "3+ years of experience in web development",
                    "Strong knowledge of TypeScript",
                    "Flexibility with version control (Git)",
                    "Experience with REST APIs",
                    "Proficiency in React.js and Next.js",
                    "Excellent problem-solving skills"
                  ].map((requirement, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F8FA]">
                      <Award className="w-5 h-5 text-[#00A7A7]" />
                      <span className="text-[#0A2540] font-open-sans">{requirement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Job Details Card */}
              <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-[#0A2540] mb-6 font-montserrat flex items-center gap-3">
                  <FileText className="w-6 h-6 text-[#00A7A7]" />
                  Job Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F8FA]">
                    <div className="w-12 h-12 bg-[#0A2540] bg-opacity-10 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-[white]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#0A2540] text-opacity-70 font-open-sans">Location</p>
                      <p className="font-semibold text-[#0A2540] font-montserrat">{job.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F8FA]">
                    <div className="w-12 h-12 bg-[#00A7A7] bg-opacity-10 rounded-xl flex items-center justify-center">
                      <DollarSign className=" w-6 h-6 text-[white]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#0A2540] text-opacity-70 font-open-sans">Salary</p>
                      <p className="font-semibold text-[#0A2540] font-montserrat">{job.salary}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F8FA]">
                    <div className="w-12 h-12 bg-[#0A2540] bg-opacity-10 rounded-xl flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-[white]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#0A2540] text-opacity-70 font-open-sans">Posted Date</p>
                      <p className="font-semibold text-[#0A2540] font-montserrat">Recently</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-[#0A2540] to-[#1a365d] rounded-3xl shadow-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-4 font-montserrat">Ready to Apply?</h3>
                <p className="mb-6 opacity-90 font-open-sans">
                  Take the next step in your career journey with this exciting opportunity.
                </p>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center gap-3 bg-[#00A7A7] hover:bg-[#008B8B] text-white font-semibold py-4 px-6 rounded-2xl transition-colors duration-200 font-montserrat group">
                    Apply Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                </div>
              </div>

              {/* About This Role */}
              <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-[#0A2540] mb-6 font-montserrat flex items-center gap-3">
                  <Clock className="w-6 h-6 text-[#00A7A7]" />
                  About This Role
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-[#0A2540] text-opacity-70 font-open-sans">Employment Type</span>
                    <span className="font-semibold text-[#0A2540] font-montserrat">Full-time</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-[#0A2540] text-opacity-70 font-open-sans">Experience Level</span>
                    <span className="font-semibold text-[#0A2540] font-montserrat">Mid-level</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-[#0A2540] text-opacity-70 font-open-sans">Remote Policy</span>
                    <span className="font-semibold text-[#0A2540] font-montserrat">On-site</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}