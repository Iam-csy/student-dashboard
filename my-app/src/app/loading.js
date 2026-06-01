import CourseLoader, { HeroSkeleton } from "./components/loading";

export default function Loading() {
  return (
    <main className="min-h-screen bg-[#070b14] px-5 py-6 sm:px-7 md:px-8 xl:px-10">
      <section className="mx-auto grid max-w-[1480px] grid-cols-1 gap-5 md:grid-cols-12 xl:gap-6">
        <HeroSkeleton />
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="md:col-span-6 xl:col-span-4">
            <CourseLoader />
          </div>
        ))}
      </section>
    </main>
  );
}
