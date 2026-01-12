import { Award, Target, Heart, Sparkles, Rocket, TrendingUp } from 'lucide-react';

export const About = () => {
  return (
  <div className="min-h-screen bg-white dark:bg-[#0F172A]">
    {/* Hero Section - Enhanced */}
    <div className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-32">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-indigo-950/20 dark:via-[#0F172A] dark:to-purple-950/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 px-4 py-2 rounded-full shadow-lg shadow-indigo-500/10 mb-8 border border-indigo-100 dark:border-indigo-900/50">
            <Sparkles className="text-indigo-600 dark:text-indigo-400" size={16} />
            <span className="text-sm font-semibold text-gray-900 dark:text-white">Our Mission</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
            Empowering developers to{' '}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
                build faster
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 blur-xl"></div>
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12">
            We build production-ready software templates that help you skip the boilerplate and focus on your unique business logic. Trusted by thousands of engineers worldwide.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto">
            {[
              { value: '2.5k+', label: 'Developers' },
              { value: '50+', label: 'Products' },
              { value: '99%', label: 'Satisfaction' },
              { value: '24/7', label: 'Support' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl hover:scale-105 transition-all duration-300">
                <div className="text-2xl md:text-3xl font-black text-indigo-600 dark:text-indigo-400 mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Values Grid - Enhanced */}
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4">Why Choose Us</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">We're committed to delivering excellence in every aspect of our products and services.</p>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {[
          { icon: Target, title: "Precision", desc: "Every line of code is crafted with attention to detail and performance.", gradient: "from-indigo-500 to-purple-500" },
          { icon: Heart, title: "Passion", desc: "We love open source and giving back to the developer community.", gradient: "from-pink-500 to-rose-500" },
          { icon: Award, title: "Quality", desc: "Enterprise-grade architecture accessible to everyone.", gradient: "from-emerald-500 to-teal-500" }
        ].map((item, idx) => (
          <div key={idx} className="group relative bg-white dark:bg-slate-800 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-slate-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden">
            {/* Gradient Background on Hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            
            <div className="relative z-10">
              <div className={`w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center text-white shadow-lg mb-4 md:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                <item.icon size={24} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3">{item.title}</h3>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Story Section - Modern & Mobile-First */}
    <div className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white dark:from-[#0B1120] dark:to-[#0F172A] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Timeline Section */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/30 px-4 py-2 rounded-full mb-6">
              <Rocket className="text-indigo-600 dark:text-indigo-400" size={16} />
              <span className="text-indigo-600 dark:text-indigo-400 font-bold text-sm">Our Journey</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4 md:mb-8 leading-tight">
              From a side project to a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">global standard</span>
            </h2>

            <div className="space-y-6 md:space-y-8 relative pl-6 md:pl-8 border-l-2 border-indigo-200 dark:border-indigo-900">
              {[
                { year: '2023', title: 'The Beginning', desc: 'Founded SaaSify as a small collection of internal tools. We realized 80% of work was repetitive setup.', active: true },
                { year: '2024', title: 'Scaling Up', desc: 'Launched our first mobile kit. Reached 1,000+ active developers and expanded the team.', active: false },
                { year: '2025', title: 'Future Vision', desc: 'Building the operating system for modern software development.', active: false }
              ].map((milestone, idx) => (
                <div key={idx} className="relative group">
                  <div className={`absolute -left-[29px] md:-left-[33px] top-0 w-4 h-4 md:w-5 md:h-5 rounded-full border-4 border-white dark:border-[#0B1120] ${
                    milestone.active ? 'bg-indigo-600 shadow-lg shadow-indigo-500/50' : 'bg-gray-300 dark:bg-slate-600'
                  } group-hover:scale-125 transition-transform`}></div>
                  
                  <div className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-900 transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-2 py-1 rounded">{milestone.year}</span>
                      <h4 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">{milestone.title}</h4>
                    </div>
                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Section - Mobile Optimized */}
          <div className="relative order-1 lg:order-2">
            <div className="relative z-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl md:rounded-3xl p-1 shadow-2xl hover:shadow-indigo-500/25 transition-all duration-500">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Team collaboration"
                className="rounded-xl md:rounded-2xl w-full h-auto object-cover"
              />
            </div>
            
            {/* Floating Card - Hidden on very small screens */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white dark:bg-slate-800 p-4 md:p-6 rounded-xl md:rounded-2xl shadow-2xl max-w-[200px] sm:max-w-xs border border-gray-100 dark:border-slate-700 hidden xs:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg">
                  <TrendingUp className="text-indigo-600 dark:text-indigo-400" size={20} />
                </div>
                <div>
                  <p className="font-black text-xl md:text-2xl text-gray-900 dark:text-white">2.5k+</p>
                </div>
              </div>
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">Developers shipping faster with SaaSify</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};
