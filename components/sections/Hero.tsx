import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { OFFICE, LAWYER } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center grain overflow-hidden bg-zinc-200 dark:bg-zinc-950">
      {/* Balança silhouette background */}
      <div
        className="absolute inset-0 flex items-center justify-end pr-8 opacity-[0.04] pointer-events-none select-none"
        aria-hidden="true"
      >
        <ScalesSVG />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-linear-to-br from-zinc-200 via-zinc-200/95 to-zinc-300 dark:from-zinc-950 dark:via-zinc-950/95 dark:to-zinc-900 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        {/* Text content */}
        <div>
          <p className="text-gold text-xs font-medium tracking-widest uppercase mb-6">
            Advocacia em Embu das Artes e Grande São Paulo
          </p>

          <h1 className="font-serif text-4xl md:text-5xl xl:text-6xl text-zinc-900 dark:text-zinc-50 leading-tight mb-6 whitespace-nowrap">
            {OFFICE.slogan}
          </h1>

          <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed mb-10 max-w-lg">
            Escritório especializado em Direito Trabalhista, Cível, da Família, Previdenciário e Assessoria Jurídica Empresarial.
            Mais de 20 anos de atuação com comprometimento, ética e resultados.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href={OFFICE.whatsappLink} variant="primary" className="text-base px-8 py-4">
              Falar pelo WhatsApp
            </Button>
            <Button href="#sobre" variant="secondary" className="text-base px-8 py-4">
              Conheça o Escritório
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-6">
            <div>
              <p className="text-zinc-900 dark:text-zinc-50 font-semibold text-2xl font-serif">20+</p>
              <p className="text-zinc-500 text-sm">anos de atuação</p>
            </div>
            <div className="w-px h-10 bg-zinc-300 dark:bg-zinc-800" aria-hidden="true" />
            <div>
              <p className="text-zinc-900 dark:text-zinc-50 font-semibold text-2xl font-serif">5</p>
              <p className="text-zinc-500 text-sm">áreas de especialização</p>
            </div>
            <div className="w-px h-10 bg-zinc-300 dark:bg-zinc-800" aria-hidden="true" />
            <div>
              <p className="text-zinc-900 dark:text-zinc-50 font-semibold text-2xl font-serif">SP</p>
              <p className="text-zinc-500 text-sm">Grande São Paulo</p>
            </div>
          </div>
        </div>

        {/* Photo */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-80 h-96 md:w-96 md:h-[480px]">
            <div
              className="absolute inset-0 border border-gold/30 rounded translate-x-4 translate-y-4"
              aria-hidden="true"
            />
            <div className="relative w-full h-full rounded overflow-hidden border border-zinc-300 dark:border-zinc-700">
              <Image
                src="/images/foto-dra.jpeg"
                alt={`${LAWYER.name} — ${LAWYER.title}`}
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 320px, 384px"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-zinc-950/40 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Role</span>
        <div className="w-px h-8 bg-linear-to-b from-zinc-600 to-transparent" />
      </div>
    </section>
  );
}

function ScalesSVG() {
  return (
    <svg
      viewBox="0 0 400 500"
      className="w-96 h-96 md:w-[500px] md:h-[500px] text-zinc-400"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="195" y="20" width="10" height="380" />
      <circle cx="200" cy="20" r="12" />
      <rect x="100" y="150" width="200" height="6" rx="3" />
      <line x1="200" y1="156" x2="130" y2="200" stroke="currentColor" strokeWidth="4" />
      <line x1="200" y1="156" x2="270" y2="200" stroke="currentColor" strokeWidth="4" />
      <ellipse cx="130" cy="210" rx="40" ry="12" />
      <ellipse cx="270" cy="210" rx="40" ry="12" />
      <rect x="160" y="395" width="80" height="8" rx="2" />
    </svg>
  );
}
