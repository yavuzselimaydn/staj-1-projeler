import { Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/constants/routes';

export const Footer = () => {
  return (
    <footer className="border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] pt-20 pb-10">
      <div className="container mx-auto px-4">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">S</div>
              <span className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">SaaSify</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
               Build and deploy stunning SaaS applications with ease using our powerful templates and tools.
            </p>
            <div className="flex justify-center lg:justify-start gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-500 hover:bg-blue-50 hover:text-blue-500 dark:hover:bg-slate-700 dark:hover:text-white transition-all"><Twitter size={20}/></a>
               <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-500 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-slate-700 dark:hover:text-white transition-all"><Instagram size={20}/></a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 gap-8 text-center lg:text-left">
             <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-6">Product</h4>
                <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
                   <li><Link to={ROUTE_PATHS.products} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Templates</Link></li>
                </ul>
             </div>
             <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-6">Company</h4>
                <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
                   <li><Link to={ROUTE_PATHS.about} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About Us</Link></li>
                   <li><Link to={ROUTE_PATHS.contact} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link></li>
                </ul>
             </div>
             <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-6">Resources</h4>
                <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
                   <li><Link to={ROUTE_PATHS.blog} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Blog</Link></li>
                   <li><Link to={ROUTE_PATHS.docs} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Docs</Link></li>
                </ul>
             </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} SaaSify Inc. All rights reserved.</p>
          <div className="flex gap-6">
             {/* <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</a> */}
             <Link to={ROUTE_PATHS.terms} className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
