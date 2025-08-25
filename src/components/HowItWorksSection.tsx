import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { FileText, UserCheck, CheckCircle, CreditCard, UserPlus, Star, Briefcase, DollarSign } from "lucide-react";

const clientSteps = [
  {
    icon: FileText,
    title: "Post Task",
    description: "Describe your AI project with details, budget, and timeline"
  },
  {
    icon: UserCheck,
    title: "Get Matched",
    description: "We connect you with the perfect AI expert for your needs"
  },
  {
    icon: CheckCircle,
    title: "Review & Approve",
    description: "Get regular updates and approve deliverables"
  },
  {
    icon: CreditCard,
    title: "Pay",
    description: "Secure payment only after you're 100% satisfied"
  }
];

const freelancerSteps = [
  {
    icon: UserPlus,
    title: "Sign Up",
    description: "Create your profile and showcase your AI expertise"
  },
  {
    icon: Star,
    title: "Showcase Skills",
    description: "Highlight your proficiency with AI tools and portfolio"
  },
  {
    icon: Briefcase,
    title: "Get Jobs",
    description: "Apply to projects that match your AI skillset"
  },
  {
    icon: DollarSign,
    title: "Deliver & Earn",
    description: "Complete projects and build your AI freelancer reputation"
  }
];

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simple steps to get started, whether you're looking to hire AI talent or offer your services
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* For Clients */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                For Clients
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {clientSteps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        <h3 className="font-bold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* For Freelancers */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                For Freelancers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {freelancerSteps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-purple-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </span>
                        <h3 className="font-bold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}