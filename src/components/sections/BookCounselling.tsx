"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, Clock, MapPin, Send, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  mobile: z.string().min(10, { message: "Please enter a valid mobile number." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  qualification: z.string().min(2, { message: "Qualification is required." }),
  schoolCollege: z.string().min(2, { message: "Institution name is required." }),
  preferredCountry: z.string().min(2, { message: "Please enter a preferred country." }),
  preferredCourse: z.string().min(2, { message: "Please enter a preferred course." }),
  city: z.string().min(2, { message: "City is required." }),
  date: z.string().min(1, { message: "Date is required." }),
  time: z.string().min(1, { message: "Time is required." }),
  message: z.string().optional(),
});

export function BookCounselling() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      qualification: "",
      schoolCollege: "",
      preferredCountry: "",
      preferredCourse: "",
      city: "",
      date: "",
      time: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Here you would typically send the data to an API or email service
    setIsSubmitted(true);
  }

  return (
    <section className="py-24 bg-[#F5F7FA] relative overflow-hidden" id="book-counselling">
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-noise z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
          
          {/* Left Text */}
          <div className="lg:col-span-5 text-slate-900">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-semibold text-sm mb-6 uppercase tracking-wider backdrop-blur-md border border-primary/10">
              Free Consultation
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
              Take the First Step Towards Your <span className="text-secondary">Global Career</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Book a free 1-on-1 counselling session with our expert advisors. We&apos;ll evaluate your profile and create a customized roadmap for your study abroad journey.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Visit Our Office</h4>
                  <p className="text-sm text-slate-500">3A/1, Indra Nagar, Coimbatore</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform">
                  <Clock className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Business Hours</h4>
                  <p className="text-sm text-slate-500">Mon - Sat: 9:30 AM - 6:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative"
            >
              {isSubmitted ? (
                <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-12 h-12" />
                  </motion.div>
                  <h3 className="text-2xl font-bold font-heading text-slate-900 mb-2">Request Received!</h3>
                  <p className="text-slate-600 max-w-sm mb-8">
                    Thank you for reaching out. Our career counsellor will contact you shortly to confirm your appointment.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-full px-8 border-slate-200">
                    Book Another Session
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" suppressHydrationWarning>
                    <h3 className="text-2xl font-bold font-heading text-slate-900 mb-6">Book Your Session</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="mobile"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Mobile Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98765 43210" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Current City</FormLabel>
                            <FormControl>
                              <Input placeholder="Coimbatore" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="qualification"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Current Qualification</FormLabel>
                            <FormControl>
                              <Input placeholder="12th / Bachelors" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="schoolCollege"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">School / College Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Institution Name" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="preferredCountry"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Preferred Country</FormLabel>
                            <FormControl>
                              <Input placeholder="UK, Germany, etc." className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="preferredCourse"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Preferred Course</FormLabel>
                            <FormControl>
                              <Input placeholder="MBA, Data Science, etc." className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Preferred Date</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input type="date" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl pl-10" {...field} />
                                <Calendar className="w-4 h-4 absolute left-3 top-4 text-slate-400 pointer-events-none" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700">Preferred Time</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input type="time" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-xl pl-10" {...field} />
                                <Clock className="w-4 h-4 absolute left-3 top-4 text-slate-400 pointer-events-none" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700">Additional Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Any specific queries or details..." 
                              className="bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-xl resize-none min-h-[100px]" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all">
                      Confirm Booking <Send className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                </Form>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
