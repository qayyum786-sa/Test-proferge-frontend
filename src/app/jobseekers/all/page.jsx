"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Headers from "../../component/Header";
import Footer from "../../component/Footer";
import { Award, Briefcase, ChevronLeft, ChevronRight, Eye } from "lucide-react";

const ROWS_PER_PAGE_OPTIONS = [10, 20, 30, 50, 100, 200, 300, 500];

const formatFilterLabel = (value = "") => {
  if (!value) {
    return "";
  }
  return value
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function JobseekersAllPage() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.proferge.com";

  useEffect(() => {
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/jobs/public`);
        const responseData = await res.json();
        if (!res.ok) {
          throw new Error(responseData.error || "Failed to fetch jobs");
        }
        const jobsArray = Array.isArray(responseData) ? responseData : responseData.jobs || [];
        if (!Array.isArray(jobsArray)) {
          throw new Error("Invalid response format from server");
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

  const getJobIdentifier = (job) => job?.slug || job?.job_slug || job?.id || "";
  const getJobDateValue = (job) => {
    const dateValue =
      job?.created_at || job?.createdAt || job?.updated_at || job?.updatedAt || job?.createdOn || job?.created_on;
    return dateValue ? new Date(dateValue).getTime() : 0;
  };

  const sortedJobs = useMemo(() => {
    return [...jobs].sort((a, b) => getJobDateValue(b) - getJobDateValue(a));
  }, [jobs]);

  const locationOptions = useMemo(() => {
    const set = new Set();
    sortedJobs.forEach((job) => {
      const location = job?.location?.trim();
      if (location) {
        set.add(location);
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [sortedJobs]);

  const jobTypeOptions = useMemo(() => {
    const set = new Set();
    sortedJobs.forEach((job) => {
      const type = job?.type?.trim();
      if (type) {
        set.add(type);
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [sortedJobs]);

  const filteredJobs = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return sortedJobs.filter((job) => {
      const matchesSearch = term
        ? (job?.title || "").toLowerCase().includes(term) || (job?.location || "").toLowerCase().includes(term)
        : true;
      const matchesLocation = selectedLocation ? job?.location === selectedLocation : true;
      const matchesJobType = selectedJobType ? job?.type === selectedJobType : true;
      return matchesSearch && matchesLocation && matchesJobType;
    });
  }, [sortedJobs, searchTerm, selectedLocation, selectedJobType]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(filteredJobs.length / rowsPerPage)), [filteredJobs.length, rowsPerPage]);
  const paginatedJobs = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredJobs.slice(start, start + rowsPerPage);
  }, [filteredJobs, page, rowsPerPage]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const startIndex = (page - 1) * rowsPerPage;

  const handleRowsPerPageChange = (event) => {
    const value = Number(event.target.value);
    if (!Number.isNaN(value)) {
      setRowsPerPage(value);
      setPage(1);
    }
  };

  const getJobDetailHref = (job) => `/jobseekers/${getJobIdentifier(job)}`;
  const getJobApplyHref = (job) => `/getstarted?jobId=${encodeURIComponent(getJobIdentifier(job))}`;

  return (
    <div className="w-full bg-white mt-16">
      <Headers />
      <main className="max-w-6xl mx-auto py-16 px-4 space-y-10">
        <div className="space-y-4 text-center">
          <div className="relative flex items-center justify-center">
            <Link
              href="/jobseekers"
              className="absolute left-0 inline-flex items-center space-x-2 px-6 py-3 rounded-xl border border-[#0A2540] text-[#0A2540] font-semibold font-[Open Sans] hover:bg-[#0A2540] hover:text-[#F7F8FA] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <div className="inline-flex items-center space-x-2 bg-[#00A7A7]/20 text-[#0A2540] px-5 py-2 rounded-full text-sm font-semibold font-[Open Sans]">
              <Award className="w-4 h-4 text-[#00A7A7]" />
              <span>All Open Roles</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-[#0A2540] font-[Montserrat]">Browse Every Opportunity</h1>
          <p className="text-[#0A2540]/80 max-w-2xl mx-auto font-[Open Sans]">
            Explore the complete list of current job openings. View the details of any role and apply instantly.
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-xl text-center font-[Open Sans]">{error}</div>
        )}

        {isLoading ? (
          <div className="text-center py-16">
            <div className="w-12 h-12 border-4 border-[#00A7A7] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-[#0A2540] mt-4 font-[Open Sans]">Loading job listings...</p>
          </div>
        ) : sortedJobs.length === 0 ? (
          <div className="text-center py-16">
            <Briefcase className="w-16 h-16 mx-auto mb-4 text-[#00A7A7]" />
            <h2 className="text-2xl font-semibold text-[#0A2540] font-[Montserrat]">No roles available right now</h2>
            <p className="text-[#0A2540]/80 font-[Open Sans]">Please check back later for new opportunities.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-transparent   border-[#E0E2E8] px-6 pt-6 pb-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by job or location"
                  className="w-full px-4 py-3 border border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7] font-[Open Sans] text-[#0A2540]"
                />
                <select
                  value={selectedLocation}
                  onChange={(event) => {
                    setSelectedLocation(event.target.value);
                    setPage(1);
                  }}
                  className="w-full px-4 py-3 border border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7] font-[Open Sans] text-[#0A2540]"
                >
                  <option value="">All Locations</option>
                  {locationOptions.map((location) => (
                    <option key={location} value={location}>
                      {formatFilterLabel(location)}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedJobType}
                  onChange={(event) => {
                    setSelectedJobType(event.target.value);
                    setPage(1);
                  }}
                  className="w-full px-4 py-3 border border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7] font-[Open Sans] text-[#0A2540]"
                >
                  <option value="">All Job Types</option>
                  {jobTypeOptions.map((type) => (
                    <option key={type} value={type}>
                      {formatFilterLabel(type)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow-xl border border-[#E0E2E8]">
              <table className="min-w-full text-center">
                <thead className="bg-[#F7F8FA] text-[#0A2540] uppercase text-base tracking-wide font-semibold">
                  <tr>
                    <th className="px-4 py-4 font-[Montserrat]">S.No</th>
                    <th className="px-6 py-4 font-[Montserrat]">Job Name</th>
                    <th className="px-4 py-4 font-[Montserrat]">Type</th>
                    <th className="px-6 py-4 font-[Montserrat]">Location</th>
                    <th className="px-5 py-4 font-[Montserrat]">View</th>
                    <th className="px-8 py-4 font-[Montserrat]">Apply Now</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedJobs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12">
                        <div className="flex flex-col items-center space-y-3 text-[#0A2540]">
                          <Briefcase className="w-12 h-12 text-[#00A7A7]" />
                          <h2 className="text-2xl font-semibold font-[Montserrat]">No roles match your filters</h2>
                          <p className="text-[#0A2540]/80 font-[Open Sans]">Try adjusting your search or filter selections.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedJobs.map((job, index) => {
                      const jobKey = getJobIdentifier(job) || job.id;
                      return (
                        <tr key={`all-table-${jobKey}`} className="border-t border-[#E0E2E8] hover:bg-[#F7F8FA]/60 transition-colors">
                          <td className="px-6 py-4 text-[#0A2540] font-[Open Sans] font-semibold">
                            {startIndex + index + 1}
                          </td>
                          <td className="px-6 py-4 text-[#0A2540] font-[Open Sans] font-semibold">
                            {formatFilterLabel(job.title || "") || "-"}
                          </td>
                          <td className="px-4 py-4 text-[#0A2540]/80 font-[Open Sans] capitalize">
                            {formatFilterLabel(job.type || "") || "-"}
                          </td>
                          <td className="px-6 py-4 text-[#0A2540]/80 font-[Open Sans]">
                            {formatFilterLabel(job.location || "") || "Location flexible"}
                          </td>
                          <td className="px-4 py-4">
                            <Link
                              href={getJobDetailHref(job)}
                              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#E0F5F5] text-[#00A7A7] hover:bg-[#00A7A7] hover:text-white transition-colors shadow-sm"
                              aria-label={`View details for ${job.title}`}
                            >
                              <Eye className="w-5 h-5" />
                              <span className="sr-only">View</span>
                            </Link>
                          </td>
                          <td className="px-6 py-4">
                            <Link
                              href={getJobApplyHref(job)}
                              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#00A7A7] to-[#008080] text-[#F7F8FA] px-4 py-2 rounded-lg font-semibold font-[Open Sans] hover:from-[#008080] hover:to-[#006666] transition-colors"
                            >
                              <span>Apply Now</span>
                              <ChevronRight className="w-4 h-4" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
              <div className="grid grid-cols-1 gap-4 mt-6 pt-4 border-t border-[#E0E2E8] md:grid-cols-3 md:items-center">
                <div className="flex items-center space-x-2 justify-start ml-4">
                  <span className="text-sm text-[#0A2540] font-[Open Sans]">Rows per page:</span>
                  <select
                    value={rowsPerPage}
                    onChange={handleRowsPerPageChange}
                    className="px-3 py-2 border border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00A7A7] font-[Open Sans] text-[#0A2540]"
                  >
                    {ROWS_PER_PAGE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <button
                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                    disabled={page === 1}
                    className={`px-4 py-2 rounded-lg font-[Open Sans] ${page === 1 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-[#00A7A7] text-white hover:bg-[#008080]"}`}
                  >
                    Previous
                  </button>
                  <span className="text-[#0A2540] font-[Open Sans]">Page {page} of {totalPages}</span>
                  <button
                    onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={page === totalPages}
                    className={`px-4 py-2 rounded-lg font-[Open Sans] ${page === totalPages ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-[#00A7A7] text-white hover:bg-[#008080]"}`}
                  >
                    Next
                  </button>
                </div>
                <div className="hidden md:block" />
              </div>
            </div>
          </div>
        )}

      </main>
      <Footer />
    </div>
  );
}
