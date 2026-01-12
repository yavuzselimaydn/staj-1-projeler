import { useMutation } from '@tanstack/react-query';
import {
  Box,
  Calendar,
  Download,
  FileText,
  Globe,
  LogOut,
  Smartphone,
  Tag,
} from 'lucide-react';
import { logoutRequest } from '@/services/auth';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ROUTE_PATHS } from '@/constants/routes';
import { USER_DOWNLOADS } from '@/data/mockData';
import { handleApiError } from '@/lib/error-handler';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const { refreshToken } = useAppSelector(state => ({
    refreshToken: state.auth.refreshToken,
  }));
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const logoutMutation = useMutation({
    mutationFn: logoutRequest,
    onError: (error) => handleApiError(error, 'Çıkış işlemi başarısız oldu. Lütfen tekrar deneyin.'),
  });

  const handleLogout = async () => {
    if (refreshToken) {
      await logoutMutation.mutateAsync({ refreshToken });
    }
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0F172A] pt-12 pb-24 relative overflow-hidden">
       
       {/* Arka Plan Efektleri */}
       <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-50/50 to-transparent dark:from-indigo-900/20 dark:to-transparent"></div>
          <div className="absolute top-[20%] right-0 w-[500px] h-[500px] bg-purple-500/10 dark:bg-purple-900/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-900/20 rounded-full blur-[120px]"></div>
       </div>

       <div className="container mx-auto px-4 max-w-6xl relative z-10">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-gray-200 dark:border-slate-800 pb-8">
             <div className="text-center md:text-left">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">My Library</h1>
                <p className="text-lg text-gray-500 dark:text-gray-400 mt-2">
                   Manage and download your premium software assets.
                </p>
             </div>
             
             {/* Logout */}
             <div className="flex items-center gap-4 bg-white dark:bg-slate-800/80 backdrop-blur-md p-3 pr-6 pl-6 rounded-full border border-gray-200 dark:border-slate-700 shadow-sm transition-transform hover:scale-[1.02]">
                <button 
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors flex items-center gap-2 group"
                >
                   <LogOut size={18} className="group-hover:-translate-x-0.5 transition-transform" />
                   <span className="text-xs font-bold">Sign Out</span>
                </button>
             </div>
          </div>

          {/* Products List */}
          <div className="space-y-4 animate-fade-in">
             {USER_DOWNLOADS.map(item => {
                const getCategoryIcon = () => {
                  switch (item.category) {
                    case 'Mobile App': return <Smartphone size={40} className="text-purple-500 drop-shadow-lg" />;
                    case 'Backend API': return <Box size={40} className="text-emerald-500 drop-shadow-lg" />;
                    case 'Web Template': 
                    default: return <Globe size={40} className="text-indigo-500 drop-shadow-lg" />;
                  }
                };

                return (
                <div key={item.id} className="group bg-white dark:bg-slate-800/60 backdrop-blur-md rounded-3xl border border-gray-200 dark:border-slate-700/60 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5">
                   <div className="flex flex-col lg:flex-row items-center gap-6 p-6 md:p-8">
                      
                      {/* Product Image */}
                      <div className="w-full lg:w-32 h-32 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-600 shrink-0 group-hover:scale-105 transition-transform duration-500 shadow-lg">
                         <img 
                           src={item.image} 
                           alt={item.title}
                           className="w-full h-full object-cover"
                           onError={(e) => {
                             e.currentTarget.style.display = 'none';
                             e.currentTarget.parentElement!.classList.add('bg-gradient-to-br', 'from-gray-50', 'to-white', 'dark:from-slate-700', 'dark:to-slate-800', 'flex', 'items-center', 'justify-center');
                             e.currentTarget.parentElement!.innerHTML = `
                               <div class="flex items-center justify-center w-full h-full">
                                 ${getCategoryIcon().props.children}
                               </div>
                             `;
                           }}
                         />
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 text-center lg:text-left w-full min-w-0">
                         <div className="mb-3">
                           <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white leading-tight break-words">{item.title}</h3>
                         </div>
                         
                         <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 md:gap-4 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900">
                               <Tag size={14} className="text-indigo-600 dark:text-indigo-400" /> 
                               <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">v{item.version}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                               <Calendar size={14} /> 
                               <span>Purchased <span className="font-medium text-gray-700 dark:text-gray-300">{item.date}</span></span>
                            </div>
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 dark:bg-slate-700 rounded-lg">
                               <span className="text-lg font-black text-gray-900 dark:text-white">${item.price}</span>
                            </div>
                         </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto min-w-[200px] border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-slate-700 pt-6 lg:pt-0 lg:pl-8 mt-2 lg:mt-0">
                         <Badge variant="secondary" className="self-center shrink-0 px-3 py-1 text-xs uppercase tracking-wide font-bold flex items-center gap-1.5 whitespace-nowrap">
                              {item.category === 'Mobile App' && <Smartphone size={12}/>}
                              {item.category === 'Backend API' && <Box size={12}/>}
                              {item.category === 'Web Template' && <Globe size={12}/>}
                              {item.category}
                         </Badge>
                         <Button className="w-full shadow-lg shadow-indigo-500/20 font-bold group-hover:-translate-y-0.5 transition-transform" icon={Download}>
                            Download
                         </Button>
                         <button 
                           onClick={() => navigate(`${ROUTE_PATHS.docs}?productId=${item.id}`)}
                           className="w-full sm:w-auto p-3 rounded-xl border border-gray-200 dark:border-slate-600 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700 dark:text-gray-400 dark:hover:text-white transition-colors flex items-center justify-center gap-2 font-medium"
                           title="View Documentation"
                         >
                            <FileText size={18} />
                            <span className="lg:hidden">Documentation</span>
                         </button>
                      </div>
                   </div>
                </div>
             );
             })}
             
             {/* Empty State */}
             {USER_DOWNLOADS.length === 0 && (
                <div className="text-center py-32 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-[2.5rem] border border-dashed border-gray-300 dark:border-slate-700">
                   <div className="w-20 h-20 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
                      <Box size={40} className="text-gray-400" />
                   </div>
                   <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">No products found</h3>
                   <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
                      Your library is looking a bit empty. Explore our catalog to find premium templates.
                   </p>
                   <Button onClick={() => navigate(ROUTE_PATHS.products)} className="px-8 py-3">Browse Store</Button>
                </div>
             )}
          </div>
       </div>
    </div>
  );
};
