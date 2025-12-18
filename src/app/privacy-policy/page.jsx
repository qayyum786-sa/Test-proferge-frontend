import Link from "next/link";
import Header from "../component/Header";
import Footer from "../component/Footer";

export const metadata = {
  title: "Privacy Policy | Proferge",
  description: "Privacy Policy for Proferge Talent Partners.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Privacy Policy</h1>

            <p className="text-slate-600 leading-relaxed mb-6">
              Proferge Talent Partners (“Proferge”, “we”, “us”, or “our”) values your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit <span className="text-indigo-600">www.proferge.com</span>.
            </p>

            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">1. Information We Collect</h2>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  <li><strong>Information you provide:</strong> name, email, phone, resume, company details.</li>
                  <li><strong>Automatically collected:</strong> IP address, device/browser info, analytics and cookies.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">2. How We Use Your Information</h2>
                <p className="text-slate-600">We use data to match candidates, communicate with clients/candidates, improve services, and comply with legal obligations.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">3. Data Sharing</h2>
                <p className="text-slate-600">We do not sell personal data. We may share information with clients (with consent), trusted service providers, and legal authorities if required.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">4. Cookies &amp; Tracking</h2>
                <p className="text-slate-600">We use cookies for analytics, performance, and personalization. You can manage cookies from your browser settings or via our <Link href="/cookies-policy" className="text-indigo-600 hover:underline">Cookies Policy</Link>.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">5. Data Retention &amp; Security</h2>
                <p className="text-slate-600">We retain personal data only as long as necessary and implement technical and organizational measures to protect it.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">6. Your Rights</h2>
                <p className="text-slate-600">You may request access, correction, deletion, or withdraw consent. Contact us at <a href="mailto:privacy@proferge.com" className="text-indigo-600 hover:underline">privacy@proferge.com</a>.</p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">7. Updates</h2>
                <p className="text-slate-600">We may update this policy periodically — changes will be posted on this page.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
