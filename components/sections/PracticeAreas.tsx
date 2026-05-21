import { SectionTitle } from "@/components/ui/SectionTitle";
import { PRACTICE_AREAS } from "@/lib/constants";

export function PracticeAreas() {
  return (
    <section id="areas" className="py-24 bg-zinc-200 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          tag="Áreas de Atuação"
          title="Como podemos ajudá-lo"
          subtitle="Atuação focada e especializada nas áreas que mais impactam a vida das pessoas."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {PRACTICE_AREAS.map((area) => (
            <article
              key={area.id}
              className="group bg-zinc-100 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded p-8 hover:border-gold/60 transition-all duration-200 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)]"
            >
              <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <ScaleIcon className="w-5 h-5 text-gold" />
              </div>

              <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50 mb-3">{area.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-500 text-sm leading-relaxed mb-6">{area.description}</p>

              <ul className="space-y-2">
                {area.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                    <span
                      className="mt-1.5 w-1 h-1 rounded-full bg-gold flex-shrink-0"
                      aria-hidden="true"
                    />
                    {detail}
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className="mt-8 inline-flex items-center gap-2 text-sm text-gold hover:text-gold-hover transition-colors"
              >
                Consulte agora
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScaleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
      />
    </svg>
  );
}
