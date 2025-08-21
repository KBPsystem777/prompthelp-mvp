import { ItemCard } from "@/components/ui/item-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { mockData } from "@/lib/config";

export function FeaturedSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            Featured Prompts
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most popular and highest-rated AI solutions from our
            community
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {mockData.featuredItems.slice(0, 8).map((item) => (
            <ItemCard key={item.id} {...item} variant="featured" />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="bg-background/50 backdrop-blur border-purple-200 hover:border-purple-300 hover:bg-purple-50"
            asChild
          >
            <Link href="/browse">
              View All Prompts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
