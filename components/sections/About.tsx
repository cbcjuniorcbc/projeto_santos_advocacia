import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { LAWYER } from "@/lib/constants";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-zinc-300 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded overflow-hidden border border-zinc-200 dark:border-zinc-800">
              <Image
                src="/images/sala-atendimento.avif"
                alt="Sala de atendimento — Santos Advocacia Especializada"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-zinc-950/30 to-transparent"
                aria-hidden="true"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-48 h-32 rounded overflow-hidden border border-zinc-300 dark:border-zinc-700 hidden lg:block">
              <Image
                src="/images/recepcao-escritorio.avif"
                alt="Recepção — Santos Advocacia Especializada"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <SectionTitle
              tag="Sobre o Escritório"
              title="Dra. Vanessa A. Santos"
            />

            <div className="space-y-4">
              {LAWYER.bio.map((paragraph, i) => (
                <p key={i} className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Badges */}
            <div className="mt-8 flex flex-wrap gap-2">
              {LAWYER.badges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 text-xs border border-gold/40 text-gold rounded-full"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
