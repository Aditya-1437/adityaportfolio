import BackgroundScene from "@/components/BackgroundScene";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full selection:bg-gray-200">
      <BackgroundScene />
      <Hero />
    </main>
  );
}
