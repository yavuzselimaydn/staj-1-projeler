
import {
  Database, Terminal, CreditCard, Activity, Layout, Box, Zap, Plus,
  ToggleLeft, ArrowRight, ChevronRight, Minus,
  FileText, Shield, Layers, Star, Lock, ShoppingCart, Check
} from 'lucide-react';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ROUTE_PATHS } from "@/constants/routes";
import { faqs, testimonials } from "@/constants/constants";
import { HOME_PLATFORM_TABS, HOME_STATS, HOME_SUMMARY_BARS, HOME_TRAFFIC_BARS } from "@/constants/home";

export const Home = () => {
  const [activeTab, setActiveTab] = useState('web');
  const [openIndex, setOpenIndex] = useState(0);
  const navigate = useNavigate();

  return (
    <>
      {/* hero */}
      <div className="relative overflow-hidden pt-20 pb-32 lg:pt-30 lg:pb-48 bg-white dark:bg-[#0F172A]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-500/20 dark:bg-indigo-500/10 rounded-full blur-[100px] -z-10"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 mb-8 animate-fade-in-up">
                <span className="flex h-2 w-2 rounded-full bg-indigo-500"></span>
                <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">v3.0 Release is Live</span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-8 leading-tight">
                Ship your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 animate-gradient-x">Next Big Idea</span>
                <br /> in days.
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Production-ready templates for Web, Mobile, and Desktop.
                Stop writing boilerplate. Start building your legacy.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={() => navigate(ROUTE_PATHS.products)}
                  icon={Layers}
                  className="h-12 px-8 text-lg shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all hover:-translate-y-1"
                >
                  Browse Products
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => navigate(ROUTE_PATHS.docs)}
                  icon={FileText}
                  className="h-12 px-8 text-lg border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all hover:-translate-y-1"
                >
                  Documentation
                </Button>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-100 dark:border-slate-800/50 flex items-center justify-center lg:justify-start gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-gray-200 overflow-hidden transition-transform hover:scale-110 hover:z-10">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 99}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center text-amber-400 mb-1">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Trusted by <span className="text-gray-900 dark:text-white font-bold">1k+</span> devs</p>
                </div>
              </div>
            </div>

            {/* Abstract Device Composition */}
            <div className="hidden lg:block lg:col-span-6 relative perspective-2000">
              <div className="relative w-full h-[550px] transform lg:rotate-y-12 transition-all duration-700 hover:rotate-y-0 group scale-90 origin-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/30 to-purple-500/30 blur-3xl -z-10 rounded-full"></div>

                {/* 1. Desktop Monitor */}
                <div className="absolute top-0 right-0 w-5/6 h-80 bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 z-10 overflow-hidden transform transition-transform hover:-translate-y-2 hover:scale-[1.02] duration-500">
                  <div className="h-8 bg-gray-50 dark:bg-slate-800 border-b border-gray-100 dark:border-slate-700 flex items-center px-4 gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                  </div>
                  <div className="p-6 grid grid-cols-3 gap-4 h-full bg-gray-50/50 dark:bg-slate-900/50">
                    <div className="col-span-1 bg-white dark:bg-slate-800 rounded-xl shadow-sm h-full p-4 space-y-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 mb-4"></div>
                      <div className="h-2 w-16 bg-gray-100 dark:bg-slate-700 rounded"></div>
                      <div className="h-2 w-12 bg-gray-100 dark:bg-slate-700 rounded"></div>
                      <div className="h-2 w-20 bg-gray-100 dark:bg-slate-700 rounded mt-4"></div>
                    </div>
                    <div className="col-span-2 space-y-4">
                      <div className="h-32 bg-white dark:bg-slate-800 rounded-xl shadow-sm p-4 relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-indigo-500/10 to-transparent"></div>
                        <div className="flex items-end gap-2 h-full pb-2 px-2 justify-between">
                          {HOME_SUMMARY_BARS.map((heightClass, i) => (
                            <div key={`${heightClass}-${i}`} className={`w-full bg-indigo-500/80 rounded-t-sm ${heightClass}`}></div>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="h-20 bg-white dark:bg-slate-800 rounded-xl shadow-sm"></div>
                        <div className="h-20 bg-white dark:bg-slate-800 rounded-xl shadow-sm"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Laptop/Web Screen */}
                <div className="absolute bottom-24 -left-4 w-2/3 h-48 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700 z-20 transform transition-all duration-700 hover:-translate-y-4 hover:-translate-x-2">
                  <div className="h-full flex flex-col">
                    <div className="h-6 border-b border-gray-100 dark:border-slate-700 flex items-center px-3 gap-1.5 bg-gray-50 dark:bg-slate-900 rounded-t-xl">
                      <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-slate-600"></div>
                      <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-slate-600"></div>
                    </div>
                    <div className="flex-1 p-4 flex gap-4">
                      <div className="w-1/3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg animate-pulse"></div>
                      <div className="w-2/3 space-y-2">
                        <div className="h-4 w-full bg-gray-100 dark:bg-slate-700 rounded"></div>
                        <div className="h-4 w-3/4 bg-gray-100 dark:bg-slate-700 rounded"></div>
                        <div className="h-20 w-full bg-gray-100 dark:bg-slate-700 rounded mt-2"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Mobile Phone */}
                <div className="absolute bottom-0 right-8 w-28 h-56 bg-gray-900 rounded-[2rem] shadow-2xl border-[6px] border-gray-800 z-30 transform -rotate-6 transition-all duration-500 hover:rotate-0 hover:-translate-y-6">
                  <div className="h-full w-full bg-white dark:bg-slate-800 rounded-[1.5rem] overflow-hidden relative">
                    <div className="absolute top-0 inset-x-0 h-6 bg-gray-100 dark:bg-slate-900 flex justify-center z-10"><div className="w-12 h-4 bg-black rounded-b-xl"></div></div>
                    <div className="mt-8 p-3 space-y-3">
                      <div className="w-10 h-10 rounded-full bg-purple-500 mx-auto shadow-lg shadow-purple-500/40"></div>
                      <div className="h-1.5 w-16 bg-gray-200 dark:bg-slate-700 mx-auto rounded"></div>
                      <div className="h-20 w-full bg-gray-100 dark:bg-slate-700/50 rounded-xl mt-4"></div>
                      <div className="h-8 w-full bg-indigo-500 rounded-lg mt-2"></div>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-20 -left-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-3 rounded-xl shadow-xl border border-white/20 z-40 flex items-center gap-3 transform transition-transform duration-1000 hover:-translate-y-3 hover:scale-105 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                    <Zap size={20} fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Performance</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">100% Score</p>
                  </div>
                </div>

                <div className="absolute -top-4 right-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-3 rounded-xl shadow-xl border border-white/20 z-40 flex items-center gap-3 transform transition-transform duration-1000 delay-100 hover:-translate-y-3 hover:scale-105 cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Shield size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Security</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Enterprise Ready</p>
                  </div>
                </div>

                <div className="absolute bottom-20 -left-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-2 pr-4 rounded-full shadow-xl border border-white/20 z-40 flex items-center gap-3 transform transition-transform duration-1000 delay-200 hover:-translate-y-3 hover:scale-105 cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <Box size={16} />
                  </div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">50+ Components</p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* stats section */}
      <section className="border-y border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 py-12">
          <div className="overflow-x-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200 dark:divide-slate-800/50 min-w-[320px]">
              {HOME_STATS.map((stat) => (
                <div key={stat.label} className="px-4">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* plaform showcase */}
      <section className="py-32 bg-[#0B1120] relative overflow-hidden">
        {/* Background FX */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/20 to-transparent"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Side: Content & Tabs */}
            <div>
              <Badge variant="primary" className="mb-6">Multi-Platform Core</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Software Solutions<br />
                <span className="text-indigo-400">For Every Need.</span>
              </h2>
              <p className="text-lg text-gray-400 mb-10 leading-relaxed">
                Browse our collection of premium software solutions. Whether you need a ready-made website, a mobile app source code, or a desktop tool, we have it all.
              </p>

              <div className="space-y-4">
                {HOME_PLATFORM_TABS.map((tab) => (
                  <div
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`group cursor-pointer p-6 rounded-2xl transition-all duration-300 border ${activeTab === tab.id
                      ? 'bg-white/10 border-indigo-500/50 shadow-lg shadow-indigo-900/20'
                      : 'bg-transparent border-transparent hover:bg-white/5'
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${activeTab === tab.id ? 'bg-indigo-500 text-white' : 'bg-gray-800 text-gray-400 group-hover:text-white'
                          }`}>
                          <tab.icon size={24} />
                        </div>
                        <div>
                          <h3 className={`text-lg font-bold transition-colors ${activeTab === tab.id ? 'text-white' : 'text-gray-300'}`}>
                            {tab.label}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">{tab.desc}</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className={`transition-transform ${activeTab === tab.id ? 'text-indigo-400 translate-x-2' : 'text-gray-600'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Dynamic Visual */}
            <div className="relative h-[400px] lg:h-[600px] bg-gray-900 rounded-3xl border border-gray-800 overflow-hidden shadow-2xl ring-1 ring-white/10">
              <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px]"></div>

              <div className="relative h-full w-full p-8 flex items-center justify-center">
                {/* Transition Container */}
                <div className="w-full h-full relative transition-all duration-500">

                  {/* Web Visual - Modern SaaS Dashboard */}
                  <div className={`absolute inset-0 flex justify-center items-center transition-opacity duration-500 ${activeTab === 'web' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                    <div className="w-full h-full bg-[#0F172A] rounded-xl border border-slate-700/50 shadow-2xl flex flex-col overflow-hidden transform scale-[0.9] sm:scale-[0.7] md:scale-[0.8] lg:scale-100 transition-transform duration-500">
                      {/* Browser Header */}
                      <div className="h-10 border-b border-slate-700/50 bg-[#1E293B] flex items-center px-4 gap-4 justify-between shrink-0">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                        </div>
                        <div className="flex-1 max-w-md mx-auto">
                          <div className="h-6 bg-slate-800/50 rounded-md border border-slate-700/50 flex items-center justify-center text-[10px] text-slate-400 font-medium gap-2">
                            <Lock size={8} /> app.analytics.com/dashboard
                          </div>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30"></div>
                      </div>
                      
                      {/* Dashboard Body */}
                      <div className="flex-1 flex overflow-hidden">
                        {/* Sidebar */}
                        <div className="w-16 bg-[#1E293B]/50 border-r border-slate-700/50 flex flex-col items-center py-4 gap-4 shrink-0">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white"><Activity size={16} /></div>
                          <div className="w-full h-[1px] bg-slate-700/50 my-2"></div>
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${i === 1 ? 'bg-slate-700 text-white' : 'text-slate-500 hover:bg-slate-800'}`}>
                              <div className="w-4 h-4 bg-current rounded-sm opacity-50"></div>
                            </div>
                          ))}
                        </div>

                        {/* Main Content */}
                        <div className="flex-1 p-6 bg-[#0F172A] overflow-hidden flex flex-col gap-6">
                          {/* Header */}
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className="text-white font-bold text-lg">Overview</h3>
                              <p className="text-slate-400 text-xs">Welcome back, Alex</p>
                            </div>
                            <div className="flex gap-2">
                              <div className="px-3 py-1.5 rounded-lg bg-indigo-500 text-white text-xs font-medium shadow-lg shadow-indigo-500/20">Export Report</div>
                            </div>
                          </div>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-3 gap-4">
                            {[
                              { label: 'Total Revenue', val: '$48,290', change: '+12%', color: 'indigo' },
                              { label: 'Active Users', val: '2,420', change: '+5%', color: 'emerald' },
                              { label: 'Bounce Rate', val: '42.3%', change: '-2%', color: 'amber' },
                            ].map((stat, i) => (
                              <div key={i} className="bg-[#1E293B]/50 p-4 rounded-xl border border-slate-700/50">
                                <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1">{stat.label}</div>
                                <div className="text-white font-bold text-lg">{stat.val}</div>
                                <div className={`text-[10px] mt-2 inline-flex px-1.5 py-0.5 rounded bg-${stat.color}-500/10 text-${stat.color}-400`}>{stat.change}</div>
                              </div>
                            ))}
                          </div>

                          {/* Main Chart Area */}
                          <div className="flex-1 bg-[#1E293B]/30 rounded-xl border border-slate-700/50 p-4 relative overflow-hidden group">
                            <div className="flex justify-between items-center mb-4">
                              <div className="text-slate-300 text-sm font-medium">Traffic Analysis</div>
                              <div className="flex gap-2">
                                {['1D', '1W', '1M'].map(t => (
                                  <div key={t} className={`text-[10px] px-2 py-1 rounded cursor-pointer ${t === '1W' ? 'bg-slate-700 text-white' : 'text-slate-500'}`}>{t}</div>
                                ))}
                              </div>
                            </div>
                            {/* Simulated Chart */}
                            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-indigo-500/10 to-transparent"></div>
                            <div className="flex items-end justify-between h-32 gap-2 px-2 pb-2">
                              {HOME_TRAFFIC_BARS.map((bar, i) => (
                                <div
                                  key={`${bar.height}-${i}`}
                                  className={`w-full bg-indigo-500/80 rounded-t-sm transition-all duration-500 group-hover:bg-indigo-400 ${bar.height} ${bar.opacity}`}
                                ></div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Visual - Modern App Profile */}
                  <div className={`absolute inset-0 flex justify-center items-center transition-opacity duration-500 ${activeTab === 'mobile' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                    <div className="w-[280px] h-[560px] bg-black border-[8px] border-gray-800 rounded-[3rem] shadow-2xl relative overflow-hidden transform scale-[0.6] sm:scale-[0.7] md:scale-[0.8] lg:scale-100 transition-transform duration-500">
                      <div className="absolute top-0 inset-x-0 h-7 bg-black z-20 flex justify-center"><div className="w-20 h-5 bg-gray-800 rounded-b-xl"></div></div>
                      
                      {/* App Screen - Light Mode for Contrast */}
                      <div className="w-full h-full bg-gray-50 flex flex-col font-sans">
                        {/* Header */}
                        <div className="pt-12 px-6 pb-4 flex justify-between items-center bg-white">
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><ChevronRight size={16} className="rotate-180" /></div>
                          <div className="font-bold text-gray-900">Product Details</div>
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600"><ShoppingCart size={16} /></div>
                        </div>

                        {/* Product Image */}
                        <div className="h-64 bg-gray-100 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-200 to-gray-100"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                             {/* Abstract Shoe Representation */}
                             <div className="w-48 h-32 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-2xl opacity-20 transform rotate-12 group-hover:scale-110 transition-transform duration-700"></div>
                             <img
                               src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/25.svg"
                               className="w-40 h-40 object-contain relative z-10 drop-shadow-2xl transform -rotate-12 group-hover:rotate-0 transition-all duration-500 filter grayscale brightness-90 sepia hue-rotate-[-50deg] saturate-200"
                               alt="Product"
                             />
                             {/* Using a placeholder image that looks like a product, styled with CSS filters to look like a shoe/product */}
                          </div>
                        </div>

                        {/* Details */}
                        <div className="flex-1 bg-white rounded-t-[2rem] -mt-6 relative z-10 p-6 flex flex-col shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h2 className="text-xl font-bold text-gray-900">Urban Runner X</h2>
                              <p className="text-gray-500 text-xs mt-1">Men's Running Collection</p>
                            </div>
                            <div className="text-lg font-bold text-indigo-600">$149</div>
                          </div>

                          <div className="flex items-center gap-1 mb-6">
                            {[1,2,3,4,5].map(i => <Star key={i} size={12} className="text-amber-400 fill-current" />)}
                            <span className="text-xs text-gray-400 ml-1">(128 reviews)</span>
                          </div>

                          <div className="space-y-4 mb-6">
                            <div>
                              <div className="text-xs font-bold text-gray-900 mb-2">Select Color</div>
                              <div className="flex gap-3">
                                {['bg-gray-900', 'bg-indigo-600', 'bg-orange-500'].map((c, i) => (
                                  <div key={i} className={`w-8 h-8 rounded-full ${c} ring-2 ring-offset-2 ${i===1 ? 'ring-indigo-600' : 'ring-transparent'} cursor-pointer`}></div>
                                ))}
                              </div>
                            </div>
                          </div>

                          <button className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold shadow-xl shadow-gray-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all mt-auto">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Visual - Productivity Tool (Kanban/Linear style) */}
                  <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${activeTab === 'desktop' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                    <div className="w-[800px] h-[500px] bg-[#121212] rounded-xl shadow-2xl border border-[#2A2A2A] flex flex-col overflow-hidden font-sans transform scale-[0.7] sm:scale-[0.6] md:scale-[0.8] lg:scale-100 transition-transform duration-500 origin-center">
                      {/* Toolbar */}
                      <div className="h-10 border-b border-[#2A2A2A] bg-[#181818] flex items-center justify-between px-4 shrink-0">
                        <div className="flex items-center gap-4">
                          <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-[#3A3A3A]"></div>
                            <div className="w-3 h-3 rounded-full bg-[#3A3A3A]"></div>
                          </div>
                          <div className="h-4 w-[1px] bg-[#2A2A2A]"></div>
                          <div className="flex items-center gap-2 text-gray-400 text-xs">
                            <Layout size={12} />
                            <span className="font-medium text-gray-300">Product Roadmap</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                              <div key={i} className="w-5 h-5 rounded-full bg-gray-700 border border-[#181818]"></div>
                            ))}
                          </div>
                          <div className="px-2 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded">Share</div>
                        </div>
                      </div>
                      
                      {/* App Body */}
                      <div className="flex-1 flex overflow-hidden bg-[#121212]">
                        {/* Sidebar */}
                        <div className="w-48 border-r border-[#2A2A2A] bg-[#141414] p-3 flex flex-col gap-1 transition-all shrink-0">
                          <div className="px-2 py-1.5 rounded-md bg-[#2A2A2A] text-white text-xs font-medium flex items-center gap-2 mb-4">
                            <div className="w-4 h-4 rounded bg-indigo-500 flex items-center justify-center text-[8px]">P</div>
                            Project Alpha
                          </div>
                          
                          {['Inbox', 'My Issues', 'Views', 'Roadmap'].map((item, i) => (
                            <div key={i} className={`px-2 py-1.5 rounded-md text-xs flex items-center gap-2 ${i === 2 ? 'bg-[#2A2A2A] text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                              <div className={`w-3 h-3 ${i === 2 ? 'text-indigo-400' : 'text-gray-600'}`}>
                                <Box size={12} />
                              </div>
                              <span>{item}</span>
                            </div>
                          ))}

                          <div className="mt-6 px-2 text-[10px] font-bold text-gray-600 uppercase tracking-wider">Your Teams</div>
                          {['Engineering', 'Design', 'Marketing'].map((item, i) => (
                            <div key={i} className="px-2 py-1.5 text-xs text-gray-500 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-700"></span> {item}
                            </div>
                          ))}
                        </div>

                        {/* Kanban Board */}
                        <div className="flex-1 p-6 overflow-x-auto">
                          <div className="flex gap-6 h-full min-w-max">
                            {/* Column 1 */}
                            <div className="w-64 flex flex-col gap-3">
                              <div className="flex items-center justify-between text-[10px] text-gray-500 uppercase font-bold mb-1 px-1">
                                <span>Backlog</span> <span className="text-gray-600">3</span>
                              </div>
                              {[1, 2].map(i => (
                                <div key={i} className="bg-[#1E1E1E] p-3 rounded-lg border border-[#2A2A2A] shadow-sm group hover:border-gray-600 transition-colors cursor-pointer">
                                  <div className="flex justify-between items-start mb-2">
                                    <span className="text-[10px] text-gray-500">PROJ-{102+i}</span>
                                    <div className="w-4 h-4 rounded-full bg-gray-800"></div>
                                  </div>
                                  <div className="text-sm text-gray-200 font-medium mb-3 leading-snug">
                                    {i === 1 ? 'Research new caching strategy for API' : 'Update documentation for v2.0'}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="px-1.5 py-0.5 rounded border border-[#333] text-gray-400 text-[10px]">Backend</div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Column 2 */}
                            <div className="w-64 flex flex-col gap-3">
                              <div className="flex items-center justify-between text-[10px] text-gray-500 uppercase font-bold mb-1 px-1">
                                <span>In Progress</span> <span className="text-indigo-400">2</span>
                              </div>
                              <div className="bg-[#1E1E1E] p-3 rounded-lg border border-[#2A2A2A] shadow-sm group hover:border-indigo-500/50 transition-colors cursor-pointer relative overflow-hidden">
                                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-indigo-500"></div>
                                <div className="flex justify-between items-start mb-2">
                                  <span className="text-[10px] text-indigo-400">PROJ-142</span>
                                  <div className="w-4 h-4 rounded-full bg-indigo-900/50 text-indigo-400 flex items-center justify-center text-[8px]">JD</div>
                                </div>
                                <div className="text-sm text-white font-medium mb-3 leading-snug">
                                  Implement authentication flow with new provider
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-[10px] border border-indigo-500/20">High Priority</div>
                                </div>
                              </div>
                            </div>

                            {/* Column 3 */}
                            <div className="w-64 flex flex-col gap-3">
                              <div className="flex items-center justify-between text-[10px] text-gray-500 uppercase font-bold mb-1 px-1">
                                <span>Done</span> <span className="text-emerald-600">5</span>
                              </div>
                              <div className="bg-[#1E1E1E] p-3 rounded-lg border border-[#2A2A2A] opacity-60 hover:opacity-100 transition-opacity">
                                <div className="flex justify-between items-start mb-2">
                                  <span className="text-[10px] text-gray-500">PROJ-98</span>
                                  <div className="w-4 h-4 rounded-full bg-emerald-900/30 text-emerald-500 flex items-center justify-center text-[8px]"><Check size={8}/></div>
                                </div>
                                <div className="text-sm text-gray-400 font-medium mb-3 line-through decoration-gray-600">
                                  Fix navigation bug on mobile
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* bento grid */}
      <section className="py-32 bg-white dark:bg-[#0F172A]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Everything you need. <br />
              <span className="text-indigo-600 dark:text-indigo-400">Nothing you don't.</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              A modular architecture designed for speed, scalability, and developer happiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(240px,auto)]">

            {/* 1. Database & Auth (Large - Top Left) */}
            <div className="md:col-span-2 rounded-3xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 p-8 flex flex-col justify-between relative overflow-hidden group hover:border-indigo-500/30 transition-all hover:-translate-y-1 duration-300">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                  <Database size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Database & Auth Ready</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm">Pre-configured with Supabase/Firebase. Authentication flows, user roles, and protected routes are built-in.</p>
              </div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-indigo-500/20 to-transparent rounded-tl-[100px] translate-x-12 translate-y-12 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-500"></div>
            </div>

            {/* 2. Type-Safe (Tall - Right Side) */}
            <div className="md:col-span-1 md:row-span-2 rounded-3xl bg-gray-900 text-white p-8 flex flex-col relative overflow-hidden border border-gray-800 group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10 flex-1">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white mb-4">
                  <Terminal size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Type-Safe Everywhere</h3>
                <p className="text-gray-400 mb-8">End-to-end type safety with TypeScript. Catch errors before you ship.</p>

                <div className="bg-black/50 rounded-xl p-4 font-mono text-xs text-gray-300 border border-white/10 shadow-inner mt-auto">
                  <div className="mb-2"><span className="text-purple-400">interface</span> <span className="text-yellow-300">User</span> {'{'}</div>
                  <div className="pl-4">id: <span className="text-blue-400">string</span>;</div>
                  <div className="pl-4">role: <span className="text-green-400">'admin'</span> | <span className="text-green-400">'user'</span>;</div>
                  <div>{'}'}</div>
                </div>
              </div>
            </div>

            {/* 3. Payments (Small) */}
            <div className="md:col-span-1 rounded-3xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-8 flex flex-col justify-center group hover:shadow-lg hover:border-green-200 dark:hover:border-green-900 transition-all hover:-translate-y-1 duration-300">
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-4 group-hover:scale-110 transition-transform">
                <CreditCard size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Payments</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Stripe & LemonSqueezy integration.</p>
            </div>

            {/* 4. Analytics (Small) */}
            <div className="md:col-span-1 rounded-3xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-8 flex flex-col justify-center group hover:shadow-lg hover:border-pink-200 dark:hover:border-pink-900 transition-all hover:-translate-y-1 duration-300">
              <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400 mb-4 group-hover:scale-110 transition-transform">
                <Activity size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Analytics</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Built-in dashboard charts & metrics.</p>
            </div>

            {/* 5. Clean Architecture (Large) */}
            <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 p-8 flex flex-col justify-between text-white relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-bl-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform duration-700"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Clean Architecture</h3>
                <p className="text-indigo-100 max-w-md">
                  Separation of concerns, modular components, and scalable folder structure designed for growing teams.
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                <div className="bg-white/10 backdrop-blur rounded-lg p-3 flex items-center gap-2 border border-white/20">
                  <Layout size={16} /> <span>Atomic Design</span>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-3 flex items-center gap-2 border border-white/20">
                  <Box size={16} /> <span>SOLID Principles</span>
                </div>
              </div>
            </div>

            {/* 6. Dark Mode Support (Small - New) */}
            <div className="md:col-span-1 md:col-start-4 rounded-3xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-8 flex flex-col justify-center group hover:shadow-lg hover:border-yellow-200 dark:hover:border-yellow-900 transition-all hover:-translate-y-1 duration-300">
              <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center text-yellow-600 dark:text-yellow-400 mb-4 group-hover:scale-110 transition-transform">
                <ToggleLeft size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Dark Mode</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Automatic theme switching included.</p>
            </div>

          </div>
        </div>
      </section>

      {/* testi monials */}
      <div className="py-20 bg-gray-50 dark:bg-[#0B1120] overflow-hidden border-y border-gray-200 dark:border-slate-800">
        <div className="container mx-auto px-4 mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Loved by developers</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="flex flex-wrap justify-center gap-6 px-4">
            {testimonials.map((item) => (
              <div key={item.id} className="w-full md:w-[350px] bg-white dark:bg-slate-800 p-6 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white text-sm">{item.name}</div>
                    <div className="text-xs text-gray-500">{item.role}</div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm whitespace-normal">
                  "{item.text}"
                </p>
              </div>
            ))}
        </div>
      </div>

      {/* faq */}
      <section className="py-24 bg-white dark:bg-[#0F172A]">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-500 dark:text-gray-400">Have a different question? Contact our support team.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gray-200 dark:border-slate-700 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 dark:bg-slate-800/50 text-left hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <span className="font-bold text-gray-900 dark:text-white">{faq.q}</span>
                  {openIndex === idx ? <Minus size={20} className="text-indigo-500" /> : <Plus size={20} className="text-gray-400" />}
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-6 bg-white dark:bg-[#0F172A] text-gray-600 dark:text-gray-400 border-t border-gray-100 dark:border-slate-800">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* readto ship */}
      <section className="py-24 relative overflow-hidden bg-indigo-600 dark:bg-indigo-900">
        {/* Decorative background patterns */}
        <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-500 mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-purple-500 mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to ship your masterpiece?</h2>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-10 font-light">
            Stop wasting time on boilerplate. Get the solid foundation you need to build your next big thing today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => navigate(ROUTE_PATHS.products)}
              variant="white"
              className="px-8 py-4 text-lg font-bold"
            >
              Browse Products
            </Button>
            <button
              onClick={() => navigate(ROUTE_PATHS.docs)}
              className="px-8 py-4 text-lg font-medium text-white border border-white/30 rounded-lg hover:bg-white/10 transition-colors flex items-center"
            >
              Read the Docs <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
          <p className="mt-8 text-sm text-indigo-200/60">Lifetime updates</p>
        </div>
      </section>
    </>
  );
};
