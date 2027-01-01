import { GraduationCap, ArrowRight } from 'lucide-react';
import { LEYENDA } from '@/data/escuela';

export default function EscuelaBanner() {
  const go = () => {
    window.history.pushState(null, '', '/escuela-de-oficios');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  return (
    <section className="bg-brand-blue py-14 text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-copper">
            <GraduationCap className="h-5 w-5" /> Escuela de Oficios Moliné
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            Inscripción abierta: Curso 1 – Electricidad
          </h2>
          <p className="mt-2 text-white/70">
            Teoría online y prácticas en taller en Neuquén. 9 meses, 576 horas.
          </p>
          <p className="mt-2 text-xs text-white/50">{LEYENDA}</p>
        </div>
        <button
          onClick={go}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-copper px-6 py-3 font-semibold shadow-lg transition hover:scale-105"
        >
          Ver curso e inscribirme <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
