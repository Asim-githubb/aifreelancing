import { Card, CardContent } from "./ui/card";
import { Zap, Users, Shield, Layers } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Supercharged Speed",
    description: "Delivered in hours, not days. AI-powered efficiency meets human creativity.",
    gradient: "from-yellow-400 to-orange-500"
  },
  {
    icon: Users,
    title: "Expert AI Operators",
    description: "Skilled in ChatGPT, Midjourney, Runway, Claude, and cutting-edge AI tools.",
    gradient: "from-blue-400 to-blue-600"
  },
  {
    icon: Shield,
    title: "Quality You Can Trust",
    description: "AI augmented with human review ensures exceptional quality every time.",
    gradient: "from-green-400 to-emerald-600"
  },
  {
    icon: Layers,
    title: "All AI Services, One Place",
    description: "From design to automation, content to code - everything AI can do.",
    gradient: "from-purple-400 to-purple-600"
  }
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose AI Freelancers?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of freelancing where artificial intelligence amplifies human expertise
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105"
              >
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}