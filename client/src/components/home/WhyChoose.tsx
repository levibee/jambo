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
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Jambo Xpress</h2>
          <p className="text-muted-foreground text-lg">Your trusted partner for Kenyan experiences.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="text-center px-4 group">
              <div className="w-16 h-16 mx-auto mb-6 text-primary bg-primary/5 rounded-2xl flex items-center justify-center border border-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <feature.icon className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="font-bold text-white mb-3 text-lg">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
