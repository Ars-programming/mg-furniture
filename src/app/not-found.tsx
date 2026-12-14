import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-luxe flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow mb-6 text-walnut">Error 404</p>
      <h1 className="display text-[3.4rem] sm:text-7xl lg:text-8xl">
        This room is <em>empty</em>
      </h1>
      <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-espresso/70">
        The page you are looking for has moved or no longer exists. Let us take you somewhere more comfortable.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/shop">Explore the collection</ButtonLink>
        <ButtonLink href="/" variant="outline" arrow={false}>
          Return home
        </ButtonLink>
      </div>
    </section>
  );
}
