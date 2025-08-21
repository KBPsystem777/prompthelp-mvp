import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { User, Code, Users, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function FeatureCardsSection() {
  const features = [
    {
      title: "Hire an AI Creator",
      description: "Discover world class AI experts",
      icon: User,
      image: "/ai-customer-service-dashboard.png",
      link: "/hire",
    },
    {
      title: "Build an AI App",
      description: "Create AI apps using prompts",
      icon: Code,
      image: "/coding-prompts-interface.png",
      link: "/build",
    },
    {
      title: "Join a Community",
      description: "Chat with other AI creators",
      icon: Users,
      image: "/social-media-automation.png",
      link: "/community",
    },
    {
      title: "Explore the Marketplace",
      description: "Browse 210k+ quality,",
      icon: Sparkles,
      image: "/content-marketing-automation.png",
      link: "/browse",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 bg-background/50 backdrop-blur border-border/50"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={400}
                    height={240}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="h-10 w-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center mb-3">
                      <feature.icon className="h-5 w-5 text-gray-700" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-0 h-auto font-medium text-purple-600 hover:text-purple-700"
                    asChild
                  >
                    <Link href={feature.link}>Learn more →</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
