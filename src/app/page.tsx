import { CATEGORIES } from "@/types";
import { comparisons } from "@/data/comparisons";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/Hero";
import { CategoryNav } from "@/components/CategoryNav";
import { CategorySection } from "@/components/CategorySection";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <CategoryNav />
      <main>
        {CATEGORIES.map((category, i) => {
          const items = comparisons.filter((c) => c.category === category);
          if (items.length === 0) return null;
          return (
            <CategorySection
              key={category}
              category={category}
              comparisons={items}
              isAlt={i % 2 === 1}
            />
          );
        })}
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
