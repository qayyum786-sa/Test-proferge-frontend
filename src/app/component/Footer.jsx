import Link from "next/link";
import { Mail, Linkedin, Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#008686]/70 text-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2 ml-2 sm:ml-0">
            <div className="flex items-center mb-4">
              <div className="flex items-center mb-4">
                <img
                  src="/logo.png"
                  alt="Proferge Talent Partners Logo"
                  className="h-12 w-auto"
                />
              </div>
            </div>
            <p
              className="text-[#F7F8FA]/80 mb-4 max-w-md font-[Open Sans]"
              style={{ lineHeight: "1.5" }}
            >
              Building trusted partnerships that drive performance and growth
              across India and the GCC.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F7F8FA]/80 hover:text-[#00A7A7] transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@proferge.com"
                className="text-[#F7F8FA]/80 hover:text-[#00A7A7] transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="ml-2 sm:ml-0">
            <h3
              className="font-semibold mb-4 text-[#F7F8FA] font-[Montserrat]"
            >
              Quick Links
            </h3>
            <ul className="space-y-2 font-[Open Sans]">
              <li>
                <Link
                  href="/aboutus"
                  className="text-[#F7F8FA]/80 hover:text-[#00A7A7] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/service"
                  className="text-[#F7F8FA]/80 hover:text-[#00A7A7] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/employers"
                  className="text-[#F7F8FA]/80 hover:text-[#00A7A7] transition-colors"
                >
                  For Employers
                </Link>
              </li>
              <li>
                <Link
                  href="/jobseekers"
                  className="text-[#F7F8FA]/80 hover:text-[#00A7A7] transition-colors"
                >
                  For Job Seekers
                </Link>
              </li>
            </ul>
          </div>

          <div className="ml-2 sm:ml-0">
            <h3
              className="font-semibold mb-4 text-[#F7F8FA] font-[Montserrat]"
            >
              Contact
            </h3>
            <ul className="space-y-2 text-[#F7F8FA]/80 font-[Open Sans]">
              <li>
                <a
                  href="mailto:contact@proferge.com"
                  className="hover:text-[#00A7A7] transition-colors"
                >
                  contact@proferge.com
                </a>
              </li>

              <li className="pt-2">Hyderabad, India</li>
              <li>Dubai, UAE</li>
              <li>Chicago, USA</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F7F8FA]/30 pt-2 mt-2">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#F7F8FA]/60 text-sm font-[Open Sans]">
              © 2025 Proferge Talent Partners. All rights reserved.
            </p>
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <div className="text-[#F7F8FA]/60 text-sm font-[Open Sans]">
                Design by{" "}
                <a
                  href="https://luminatewebsol.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00A7A7] transition-colors"
                >
                  Luminate Web Solutions
                </a>
              </div>
              <div className="flex space-x-6 text-sm font-[Open Sans]">
                <Link
                  href="/privacy-policy"
                  className="text-[#F7F8FA]/60 hover:text-[#00A7A7] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-[#F7F8FA]/60 hover:text-[#00A7A7] transition-colors"
                >
                  Terms of Use
                </Link>
                <Link
                  href="/cookies-policy"
                  className="text-[#F7F8FA]/60 hover:text-[#00A7A7] transition-colors"
                >
                  Cookies Policy
                </Link>
                <Link
                  href="/disclaimer"
                  className="text-[#F7F8FA]/60 hover:text-[#00A7A7] transition-colors"
                >
                  Disclaimer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}