import {
  HeroInteractiveMasthead,
  IngredientMarquee,
  InteractiveHousesStage,
  InteractiveKitchenLedger,
} from "@/components/MotionPrimitives";
import { HomeSearchBar } from "@/components/HomeSearchBar";

export default function HomePage() {
  return (
    <div>
      <HeroInteractiveMasthead />
      <IngredientMarquee />
      <HomeSearchBar />
      <InteractiveKitchenLedger />
      <InteractiveHousesStage />
    </div>
  );
}
