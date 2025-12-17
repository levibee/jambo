import { ShieldCheck, Star, Clock, Users } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Partners",
    description: "All drivers and hosts are thoroughly vetted and verified."
  },
  {
    icon: Star,
    title: "Top Rated",
    description: "4.9 average rating from thousands of happy travelers."
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer support for your peace of mind."
  },
  {
    icon: Users,
    title: "Local Experts",
    description: "Experience Kenya through the eyes of passionate locals."
  }
];

export function WhyChoose() {
  return (
    <section className="py-24 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Why Choose Jambo Xpress</h2>
          <p className="text-gray-500">Your trusted partner for Kenyan experiences.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="text-center px-4">
              <div className="w-12 h-12 mx-auto mb-6 text-primary">
                <feature.icon className="w-full h-full stroke-[1.5]" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-sm">{feature.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
