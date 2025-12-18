import Link from "next/link";
import Header from "../component/Header";
import Footer from "../component/Footer";

export const metadata = {
  title: "Cookies Policy | Proferge",
  description: "Cookies Policy for Proferge Talent Partners.",
};

export default function CookiesPolicyPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-slate-50 text-slate-800">
        <section className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Cookies Policy</h1>

            <p className="text-slate-600 mb-6">
              This Cookies Policy explains how Proferge Talent Partners uses cookies and similar technologies when you visit <span className="text-indigo-600">www.proferge.com</span>.
            </p>

            <div className="grid gap-6">
              <div className="rounded-lg border p-5 bg-slate-50">
                <h2 className="text-lg font-semibold mb-2">What are cookies?</h2>
                <p className="text-slate-600">Cookies are small text files placed on your device by websites. They help sites function and provide analytics and personalization.</p>
              </div>

              <div className="rounded-lg border p-5 bg-slate-50">
                <h2 className="text-lg font-semibold mb-2">How we use cookies</h2>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  <li>Ensure website functionality and security.</li>
                  <li>Understand visitor behavior (analytics).</li>
                  <li>Remember user preferences and settings.</li>
                  <li>Support marketing and recruitment campaigns.</li>
                </ul>
              </div>

              <div className="rounded-lg border p-5 bg-slate-50">
                <h2 className="text-lg font-semibold mb-2">Types of cookies</h2>
                <div className="grid md:grid-cols-2 gap-4 text-slate-600">
                  <div>
                    <p className="font-medium">Necessary</p>
                    <p className="text-sm">Required for core functionality (security, accessibility).</p>
                  </div>
                  <div>
                    <p className="font-medium">Analytics</p>
                    <p className="text-sm">Help us measure traffic and improve the site.</p>
                  </div>
                  <div>
                    <p className="font-medium">Functional</p>
                    <p className="text-sm">Remember preferences like language or region.</p>
                  </div>
                  <div>
                    <p className="font-medium">Marketing</p>
                    <p className="text-sm">Used to deliver relevant ads or job listings.</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-5 bg-slate-50">
                <h2 className="text-lg font-semibold mb-2">Managing cookies</h2>
                <p className="text-slate-600">You can control or delete cookies via your browser settings. Disabling cookies may impact site functionality. For guidance, visit <span className="text-indigo-600">aboutcookies.org</span>.</p>
              </div>

              <div className="rounded-lg border p-5 bg-slate-50">
                <h2 className="text-lg font-semibold mb-2">Contact</h2>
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
