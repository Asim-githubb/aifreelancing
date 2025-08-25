import { Card, CardContent } from "./ui/card";
import { 
  Palette, 
  PenTool, 
  Video, 
  Code, 
  MessageSquare, 
  Mic, 
  FileText, 
  Lightbulb,
  Globe
} from "lucide-react";

const categories = [
  {
    icon: Palette,
    title: "AI Design",
    description: "Logos, graphics, UI/UX with Midjourney, DALL-E",
    gradient: "from-pink-400 to-red-500",
    bgColor: "bg-pink-50"
  },
  {
    icon: PenTool,
    title: "AI Content Writing",
    description: "Articles, copy, scripts with ChatGPT, Claude",
    gradient: "from-blue-400 to-blue-600",
    bgColor: "bg-blue-50"
  },
  {
    icon: Video,
    title: "AI Video",
    description: "Video editing, animation with Runway, Pika",
    gradient: "from-purple-400 to-purple-600",
    bgColor: "bg-purple-50"
  },
  {
    icon: Code,
    title: "AI Coding & Automation",
    description: "Scripts, apps, workflows with Cursor, GitHub Copilot",
    gradient: "from-green-400 to-emerald-600",
    bgColor: "bg-green-50"
  },
  {
    icon: MessageSquare,
    title: "AI Chatbots",
    description: "Customer service, support bots",
    gradient: "from-yellow-400 to-orange-500",
    bgColor: "bg-yellow-50"
  },
  {
    icon: Mic,
    title: "AI Voice & Audio",
    description: "Podcasts, voiceovers with ElevenLabs",
    gradient: "from-indigo-400 to-indigo-600",
    bgColor: "bg-indigo-50"
  },
  {
    icon: FileText,
    title: "Document Generation",
    description: "Reports, presentations, documentation",
    gradient: "from-teal-400 to-teal-600",
    bgColor: "bg-teal-50"
  },
  {
    icon: Lightbulb,
    title: "Prompt Engineering",
    description: "Custom AI prompts and optimization",
    gradient: "from-amber-400 to-yellow-500",
    bgColor: "bg-amber-50"
  },
  {
    icon: Globe,
    title: "AI Website Building",
    description: "No-code websites with AI assistance",
    gradient: "from-cyan-400 to-blue-500",
    bgColor: "bg-cyan-50"
  }
];

export function CategoriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            AI Services We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From creative design to complex automation, our AI experts can handle any project
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={index} 
                className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:scale-105 cursor-pointer ${category.bgColor}`}
              >
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-8 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            View All Categories
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}