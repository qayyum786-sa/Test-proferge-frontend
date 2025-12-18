import Link from "next/link";
import Header from "../component/Header";
import Footer from "../component/Footer";

export const metadata = {
  title: "Terms & Conditions | Proferge",
  description: "Terms and Conditions for Proferge Talent Partners.",
};

export default function TermsPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 text-slate-800">
        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Terms &amp; Conditions</h1>

            <p className="text-slate-600 leading-relaxed mb-6">
              Welcome to <strong>Proferge Talent Partners</strong> (“Proferge”, “we”, “us”, or “our”). By accessing or using our website <span className="text-indigo-600">www.proferge.com</span>, you agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using our website or services.
            </p>

            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">1. Use of the Website</h2>
                <p className="text-slate-600">The content on this website is for general information regarding our staffing, recruitment, and HR consulting services. You agree not to misuse the website or engage in unlawful or unauthorized activity. Proferge reserves the right to restrict or terminate access if misuse is detected.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">2. Accuracy of Information</h2>
                <p className="text-slate-600">We strive for accuracy but do not guarantee completeness, error-free content, or that information is updated at all times. We may modify or remove content without prior notice.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">3. Intellectual Property</h2>
                <p className="text-slate-600">All materials on this site (logos, text, graphics) are our property unless otherwise stated. Reproduction or distribution without written permission is prohibited.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">4. Limitation of Liability</h2>
                <p className="text-slate-600">Proferge shall not be liable for any direct or indirect damages resulting from the use (or inability to use) our website or services.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">5. External Links</h2>
                <p className="text-slate-600">Links to external websites are for convenience only and do not imply endorsement. We are not responsible for their content.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">6. Data Protection</h2>
                <p className="text-slate-600">Any personal information shared will be handled in accordance with our <Link href="/privacy-policy" className="text-indigo-600 hover:underline">Privacy Policy</Link>.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">7. Indemnification</h2>
                <p className="text-slate-600">You agree to indemnify and hold Proferge harmless from claims arising from your use of the website or breach of these terms.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">8. Governing Law</h2>
                <p className="text-slate-600">These Terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.</p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">9. Contact</h2>
                <p className="text-slate-600">For queries regarding these Terms, email <a href="mailto:Contact@proferge.com" className="text-indigo-600 hover:underline">Contact@proferge.com</a>.</p>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
