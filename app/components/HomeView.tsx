import { HomeHero } from './home/HomeHero';
import { HomeCategories } from './home/HomeCategories';
import { FeaturedProducts } from './home/FeaturedProducts';
import { HomeBenefits } from './home/HomeBenefits';
import { HomeHeritage } from './home/HomeHeritage';
import { HomeContact } from './home/HomeContact';

export function HomeView() {
  return (
    <div className="w-full">
      <HomeHero />
      <HomeCategories />
      <FeaturedProducts />
      <HomeBenefits />
      <HomeHeritage />
      <HomeContact />
    </div>
  );
}
