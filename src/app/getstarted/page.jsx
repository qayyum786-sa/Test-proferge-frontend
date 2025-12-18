"use client";

import { useState, useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import Head from "next/head";
import Header from "../component/Header";
import Footer from "../component/Footer";

export default function GetStartedPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: null,
    jobId: "",
    jobType: "",
    experience: "",
    location: "",
  });

  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimeoutRef = useRef(null);
  const fileInputRef = useRef(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.proferge.com";

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/jobs/public`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to fetch jobs");
        setJobs(Array.isArray(data) ? data : data.jobs || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setFormData((prev) => ({ ...prev, resume: file || null }));
  };

  const showToast = (message) => {
    if (!message) {
      return;
    }
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    setIsToastVisible(true);
    toastTimeoutRef.current = setTimeout(() => {
      setIsToastVisible(false);
      toastTimeoutRef.current = null;
    }, 3500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true); // Set loading state

    // Trim and validate required fields
    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const jobId = formData.jobId.trim();
    const coverLetter = formData.coverLetter.trim();

    if (!fullName || !email || !phone || !jobId || !formData.resume) {
      setError("Please fill all required fields and upload your resume.");
      setIsSubmitting(false);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    try {
      const form = new FormData();
      form.append("full_name", fullName); // Aligned with backend
      form.append("email", email);
      form.append("phone", phone);
      form.append("cover_letter", coverLetter || ""); // Aligned with backend
      form.append("job_id", jobId); // Aligned with backend
      form.append("resume", formData.resume);

      // Log FormData for debugging (remove in production)
      for (let [key, value] of form.entries()) {
        console.log(`${key}:`, value);
      }

      const res = await fetch(`${API_URL}/api/applications/public`, {
        method: "POST",
        body: form,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit application");

      showToast("Form submitted successfully");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        coverLetter: "",
        resume: null,
        jobId: "",
        jobType: "",
        experience: "",
        location: "",
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; // Reset file input
      }
    } catch (err) {
      console.error("Submission error:", err);
      setError(err.message || "An error occurred while submitting your application.");
    } finally {
      setIsSubmitting(false); // Reset loading state
    }
  };

  return (
    <>
      <Head>
        <title>Get Started - Proferge Talent Partners</title>
      </Head>
      <Header />

      {isToastVisible && (
        <div className="fixed top-6 right-6 z-50">
          <div className="flex items-center space-x-3 bg-white border border-[#E0E2E8] shadow-[0_20px_50px_rgba(10,37,64,0.15)] rounded-2xl px-5 py-4 min-w-[260px]">
            <div className="w-10 h-10 rounded-full bg-[#E6FFFA] text-[#00A7A7] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-[#0A2540] font-[Montserrat]">{toastMessage}</span>
              <span className="text-xs text-[#0A2540]/60 font-[Open Sans]">We'll be in touch shortly.</span>
            </div>
          </div>
        </div>
      )}

      <main className="min-h-screen bg-[#F7F8FA] flex flex-col items-center py-16 px-4">
        <div className="max-w-6xl w-full">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-[#0A2540] bg-[#00A7A7]/20 px-4 py-2 rounded-full font-[Open Sans]">
              GET STARTED
            </span>
            <h1 className="text-5xl font-bold text-[#0A2540] mb-6 font-[Montserrat]">
              Start Your Journey With Us
            </h1>
            <p className="text-xl text-[#0A2540]/80 max-w-3xl mx-auto leading-relaxed font-[Open Sans]">
              Whether you're looking to hire top talent or find your next career opportunity, we make the process simple, efficient, and rewarding.
            </p>
          </div>

          {/* Job Application Form */}
          <div className="bg-white rounded-3xl shadow-2xl border border-[#E0E2E8] overflow-hidden">
            <div className="bg-[#0A2540] p-8 text-[#F7F8FA] text-center">
              <h2 className="text-3xl font-bold mb-2 font-[Montserrat]">Apply for Your Dream Job</h2>
              <p className="text-[#F7F8FA]/80 font-[Open Sans]">
                Complete the form below and we'll help you find the perfect match
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {error && (
                <div className="bg-red-100 text-red-700 p-4 rounded-xl text-center font-[Open Sans]">
                  {error}
                </div>
              )}

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Full Name"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7]"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email Address"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7]"
              />

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Phone Number"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7]"
              />

              <select
                name="jobId"
                value={formData.jobId}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7]"
              >
                <option value="">Select Job</option>
                {isLoading ? (
                  <option>Loading jobs...</option>
                ) : jobs.length === 0 ? (
                  <option>No jobs available</option>
                ) : (
                  jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} ({job.location || "Remote"})
                    </option>
                  ))
                )}
              </select>

              <textarea
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
                placeholder="Cover Letter (optional)"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7]"
                rows={4}
              />

              <input
                type="file"
                name="resume"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx"
                required
                ref={fileInputRef}
                className="w-full px-4 py-3 border rounded-xl"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-[#00A7A7] text-white py-4 rounded-xl font-semibold hover:bg-[#008b8b] transition ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}