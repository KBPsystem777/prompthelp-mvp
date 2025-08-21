import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Star, Users2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function HeroSection() {
  return (
    <section className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-gradient-to-b from-background via-background to-muted/20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />

      <div className="container relative px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Main Heading */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              <span className="block">{siteConfig.hero.title}</span>
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Explore 210k expert-crafted prompt templates
            </p>
            <p className="text-lg sm:text-xl text-muted-foreground/80 max-w-3xl mx-auto">
              <span className="text-purple-500 font-medium">
                Midjourney, ChatGPT, Veo, FLUX &{" "}
              </span>
              <span className="text-blue-500 font-medium">more</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 max-w-md sm:max-w-none mx-auto">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-lg px-8 py-4 h-14"
              asChild
            >
              <Link href="/browse">
                Explore prompts
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 h-14 bg-background/50 backdrop-blur"
              asChild
            >
              <Link href="/dashboard">Sell prompts</Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="font-medium">22,000+ five star reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-green-500" />
              <span className="font-medium">Trusted by 350,000+ users</span>
            </div>
          </div>

          {/* Featured In */}
          <div className="pt-12">
            <p className="text-sm text-muted-foreground/60 mb-6">Featured in</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
              <div className="text-lg font-bold text-muted-foreground">
                THE VERGE
              </div>
              <div className="text-lg font-bold text-muted-foreground">
                WIRED
              </div>
              <div className="text-lg font-bold text-muted-foreground">
                PSTGMPANY
              </div>
              <div className="text-lg font-bold text-muted-foreground">
                FINANCIAL TIMES
              </div>
              <div className="text-lg font-bold text-muted-foreground">
                TechCrunch
              </div>
              <div className="text-lg font-bold text-muted-foreground italic">
                The Atlantic
              </div>
              <div className="text-lg font-bold text-muted-foreground">WSJ</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
