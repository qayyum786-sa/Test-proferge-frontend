import Link from "next/link";
import Header from "../component/Header";
import Footer from "../component/Footer";

export const metadata = {
  title: "Disclaimer | Proferge",
  description: "Legal disclaimer for Proferge Talent Partners.",
};

export default function DisclaimerPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 text-slate-800">
        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Disclaimer</h1>

            <p className="text-slate-600 mb-6">
              The information provided on this website is for general informational purposes only. While we aim to keep content accurate and up to date, Proferge Talent Partners makes no warranties regarding completeness or accuracy of the information.
            </p>

            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">Professional Services Disclaimer</h2>
                <p className="text-slate-600">Information on this site does not constitute professional advice or a binding offer of employment. Clients and candidates should independently verify information before acting upon it.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">External Links</h2>
                <p className="text-slate-600">We provide links to third-party sites for convenience. Proferge does not control or endorse external content and is not responsible for it.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">Limitation of Liability</h2>
                <p className="text-slate-600">Proferge, its affiliates, employees, or partners shall not be liable for any indirect, incidental, or consequential losses arising from use of our website.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">Updates &amp; Jurisdiction</h2>
                <p className="text-slate-600">We may update this Disclaimer without notice. This site is governed by the laws of India and disputes fall under the courts in Hyderabad, Telangana.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">Contact</h2>
                <p className="text-slate-600">For questions, email <a href="mailto:Contact@proferge.com" className="text-indigo-600 hover:underline">Contact@proferge.com</a>.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
