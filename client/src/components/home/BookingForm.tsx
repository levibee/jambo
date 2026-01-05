import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { CalendarIcon, MapPin, Clock, Users, ArrowRight, Plane, Search } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { motion } from "framer-motion";

const formSchema = z.object({
  pickup: z.string().min(2, "Required"),
  dropoff: z.string().min(2, "Required"),
  date: z.date({
    required_error: "Required",
  }),
  time: z.string().min(1, "Required"),
  passengers: z.string().min(1, "Required"),
});

export function BookingForm() {
  const [activeTab, setActiveTab] = useState("transfers");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pickup: "",
      dropoff: "",
      time: "12:00",
      passengers: "1",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <motion.div 
      className="w-full max-w-5xl mx-auto mt-12"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <div className="bg-white border border-gray-200 p-2 rounded-[2rem] shadow-2xl">
        <Tabs defaultValue="transfers" className="w-full" onValueChange={setActiveTab}>
          <div className="flex justify-center mb-6 pt-4">
             <TabsList className="bg-gray-100 p-1 rounded-full border border-gray-200">
              <TabsTrigger 
                value="transfers" 
                className="rounded-full px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-600 font-medium transition-all"
              >
                <Plane className="w-4 h-4 mr-2" />
                Airport Transfers
              </TabsTrigger>
              <TabsTrigger 
                value="experiences" 
                className="rounded-full px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-600 font-medium transition-all"
              >
                <Search className="w-4 h-4 mr-2" />
                Find Experiences
              </TabsTrigger>
            </TabsList>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="p-4 md:p-6 bg-gray-50/50 rounded-3xl border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                {/* Pickup */}
                <div className="md:col-span-3">
                  <FormField
                    control={form.control}
                    name="pickup"
                    render={({ field }) => (
                      <FormItem className="space-y-0">
                        <FormControl>
                          <div className="relative group">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                            <Input 
                              placeholder="Pickup Location" 
                              className="pl-12 h-14 bg-white border-gray-200 focus:border-primary/50 rounded-2xl text-base text-gray-900 placeholder:text-gray-400" 
                              {...field} 
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="absolute text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Dropoff */}
                <div className="md:col-span-3">
                  <FormField
                    control={form.control}
                    name="dropoff"
                    render={({ field }) => (
                      <FormItem className="space-y-0">
                        <FormControl>
                          <div className="relative group">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
                            <Input 
                              placeholder="Dropoff Location" 
                              className="pl-12 h-14 bg-white border-gray-200 focus:border-primary/50 rounded-2xl text-base text-gray-900 placeholder:text-gray-400" 
                              {...field} 
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="absolute text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Date & Time */}
                <div className="md:col-span-2">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem className="space-y-0">
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"outline"}
                                className={cn(
                                  "h-14 w-full pl-4 text-left font-normal bg-white border-gray-200 hover:bg-gray-50 rounded-2xl text-base text-gray-900",
                                  !field.value && "text-gray-400"
                                )}
                              >
                                {field.value ? (
                                  format(field.value, "MMM dd")
                                ) : (
                                  <span>Date</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 text-gray-400" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={field.value}
                              onSelect={field.onChange}
                              disabled={(date) =>
                                date < new Date()
                              }
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </FormItem>
                    )}
                  />
                </div>

                <div className="md:col-span-2">
                   <FormField
                    control={form.control}
                    name="passengers"
                    render={({ field }) => (
                      <FormItem className="space-y-0">
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-14 bg-white border-gray-200 rounded-2xl text-base text-gray-900">
                              <div className="flex items-center gap-2 text-gray-500">
                                <Users className="h-4 w-4" />
                                <SelectValue placeholder="Pax" />
                              </div>
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-white border-gray-200">
                            <SelectItem value="1" className="text-gray-900">1 Person</SelectItem>
                            <SelectItem value="2" className="text-gray-900">2 People</SelectItem>
                            <SelectItem value="3" className="text-gray-900">3 People</SelectItem>
                            <SelectItem value="4" className="text-gray-900">4 People</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                </div>

                {/* Submit */}
                <div className="md:col-span-2">
                  <Button type="submit" className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl shadow-lg shadow-primary/25 transition-all hover:scale-[1.02]">
                    Search
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>

              </div>
            </form>
          </Form>
        </Tabs>
      </div>
    </motion.div>
  );
}
