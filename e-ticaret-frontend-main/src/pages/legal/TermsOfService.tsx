import { Check, Mail, FileText } from 'lucide-react';

export const TermsOfService = () => {
  return (
    <>
      <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24 transition-colors duration-300">
        
        {/* Minimal Header */}
        <div className="container mx-auto px-4 max-w-3xl mb-20 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gray-100 dark:bg-slate-900 text-gray-900 dark:text-white mb-6">
            <FileText size={20} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Last updated: November 21, 2025
          </p>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="space-y-16">
            
            {/* Section 1 */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-900 text-sm font-bold text-gray-500 dark:text-gray-400">1</span>
                Acceptance of Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed pl-11 text-lg">
                By accessing or using the SaaSify website, templates, software, and related services (collectively, the "Service"), you agree to comply with and be bound by these Terms of Service.
              </p>
            </section>

            {/* Section 2 - Unrestricted Usage */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/20 text-sm font-bold text-green-600 dark:text-green-400">2</span>
                Usage Rights & Freedom
              </h2>
              <div className="pl-11">
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 text-lg">
                  We believe in true creative freedom. Unlike traditional software licenses, our products come with <strong>zero restrictions</strong> on how you use them.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Unlimited personal projects",
                    "Unlimited commercial projects",
                    "Modify & customize freely",
                    "No attribution required",
                    "Resell & redistribute allowed"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-slate-900/50 p-4 rounded-xl border border-gray-100 dark:border-slate-800">
                      <Check size={16} className="text-green-600 dark:text-green-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-900 text-sm font-bold text-gray-500 dark:text-gray-400">3</span>
                Account Security
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed pl-11 text-lg">
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-900 text-sm font-bold text-gray-500 dark:text-gray-400">4</span>
                Disclaimer & Liability
              </h2>
              <div className="pl-11 space-y-4 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  The Service is provided on an "AS IS" and "AS AVAILABLE" basis without any warranties of any kind.
                </p>
                <p>
                  SaaSify shall not be liable for any damages arising from the use of the Service, including direct, indirect, incidental, or consequential damages.
                </p>
              </div>
            </section>

            {/* Contact Section */}
            <div className="pt-16 mt-16 border-t border-gray-100 dark:border-slate-800">
              <div className="flex flex-col items-center text-center">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Questions?</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  Contact us for any legal inquiries.
                </p>
                <a href="mailto:support@saasify.com" className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                  <Mail size={18} />
                  support@saasify.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};
