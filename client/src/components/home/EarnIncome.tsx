import { Button } from "@/components/ui/button";

export function EarnIncome() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-[#FAF7F5] border border-[#EBE5DF] rounded-xl p-10 md:p-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Share Your Passion, Earn Income</h2>
            <p className="text-gray-600 mb-8">Join our community of drivers and hosts. List your vehicle or experience and start earning today.</p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-md px-8 py-6">
                Become a Driver
              </Button>
              <Button variant="outline" className="border-gray-300 hover:bg-gray-50 text-gray-700 font-bold rounded-md px-8 py-6">
                Become a Host
              </Button>
            </div>
          </div>
          {/* Optional decorative element could go here */}
        </div>
      </div>
    </section>
  );
}
