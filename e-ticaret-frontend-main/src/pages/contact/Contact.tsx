import { useState } from 'react';
import { Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CONTACT_CARDS } from '@/constants/contact';
import { submitContactForm } from '@/services/contact';
import { extractErrorMessage } from '@/lib/error-handler';
import { contactSchema, type ContactSchema } from '@/types/schemas';

export const Contact = () => {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: ContactSchema) => submitContactForm(data),
    onSuccess: () => {
      setSubmitStatus('success');
      reset();
      toast.success('Message sent successfully!');
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, 'Failed to send message. Please try again.'));
    }
  });

  const onSubmit = (data: ContactSchema) => {
    mutate(data);
  };

  return (
  <div className="min-h-screen bg-gray-50 dark:bg-[#0B1120] pt-24 pb-24 relative overflow-hidden">
    {/* Dekoratif Arka Plan */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]"></div>
    </div>
    
    <div className="container mx-auto px-4 max-w-6xl relative z-10">
       
       {/* Header Bölümü: Ortalanmış ve Net */}
       <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="primary" className="mb-4">Contact Us</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">We’d love to hear from you.</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
             Have a question about our templates, pricing, or need custom enterprise support? We're ready to answer all your questions.
          </p>
       </div>

       <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Sol Taraf: İletişim Bilgi Kartları */}
          <div className="lg:col-span-5 space-y-6">
            {CONTACT_CARDS.map((card) => (
              <div key={card.title} className="bg-white dark:bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all group cursor-default">
                <div className="flex items-start gap-5">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform shrink-0">
                    <card.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{card.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">{card.subtitle}</p>
                    {card.href ? (
                      <a href={card.href} className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">{card.value}</a>
                    ) : (
                      <p className="text-gray-900 dark:text-gray-200 font-medium text-sm">{card.value}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sağ Taraf: İletişim Formu */}
          <div className="lg:col-span-7">
             <div className="bg-white dark:bg-slate-800 p-8 md:p-10 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl">
               <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                  {submitStatus === 'success' && (
                    <Alert variant="success" className="bg-green-50 dark:bg-green-900/20">
                      <AlertTitle>Mesaj alındı</AlertTitle>
                      <AlertDescription>Mesajınız iletildi. En kısa sürede dönüş yapacağız.</AlertDescription>
                    </Alert>
                  )}
                   <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <Label required htmlFor="first_name" className="text-gray-700 dark:text-gray-300">First name</Label>
                         <Input 
                            {...register('first_name')}
                            id="first_name"
                            type="text" 
                            className="h-12 bg-gray-50 dark:bg-slate-900/50"
                            placeholder="Jane" 
                         />
                         {errors.first_name && <p className="text-red-500 text-xs">{errors.first_name.message}</p>}
                      </div>
                      <div className="space-y-2">
                         <Label required htmlFor="last_name" className="text-gray-700 dark:text-gray-300">Last name</Label>
                         <Input 
                            {...register('last_name')}
                            id="last_name"
                            type="text" 
                            className="h-12 bg-gray-50 dark:bg-slate-900/50"
                            placeholder="Doe" 
                         />
                         {errors.last_name && <p className="text-red-500 text-xs">{errors.last_name.message}</p>}
                      </div>
                   </div>
                   <div className="space-y-2">
                      <Label required htmlFor="email" className="text-gray-700 dark:text-gray-300">Email</Label>
                      <Input 
                         {...register('email')}
                         id="email"
                         type="email" 
                         className="h-12 bg-gray-50 dark:bg-slate-900/50"
                         placeholder="jane@example.com" 
                      />
                      {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                   </div>
                   <div className="space-y-2">
                      <Label required htmlFor="message" className="text-gray-700 dark:text-gray-300">Message</Label>
                      <Textarea 
                         {...register('message')}
                         id="message"
                         rows={5} 
                         className="bg-gray-50 dark:bg-slate-900/50 min-h-[140px]"
                         placeholder="Tell us how we can help..."
                      />
                      {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
                   </div>
                   <Button disabled={isPending} className="w-full py-4 text-lg shadow-lg shadow-indigo-500/20 font-bold" icon={Send}>
                      {isPending ? 'Sending...' : 'Send Message'}
                   </Button>
                </form>
             </div>
          </div>

       </div>
    </div>
  </div>
  );
};
