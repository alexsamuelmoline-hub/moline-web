import { Target, Eye, Handshake, Heart, ShieldCheck, Award, HardHat, Clock } from 'lucide-react';

const values = [
  {
    icon: Handshake,
    title: 'Honestidad',
    text: 'Decimos lo que hacemos y hacemos lo que decimos, con presupuestos claros y diagnósticos reales.',
  },
  {
    icon: Heart,
    title: 'Lealtad',
    text: 'Cuidamos a nuestros clientes, partners y equipo como relaciones de largo plazo.',
  },
  {
    icon: ShieldCheck,
    title: 'Confianza',
    text: 'La construimos en cada trabajo cumplido, a tiempo y bien hecho.',
  },
  {
    icon: Clock,
    title: 'Compromiso',
    text: 'Respuesta operativa 24/7, cuando el cliente lo necesita.',
  },
  {
    icon: HardHat,
    title: 'Seguridad',
    text: 'Trabajo bajo normas y con instrumental certificado.',
  },
  {
    icon: Award,
    title: 'Calidad técnica',
    text: 'Cada instalación se mide, se ensaya y se documenta.',
  },
];

export default function AboutSection() {
  return (
    <section id="nosotros" className="bg-brand-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-copper/10 px-4 py-1.5 text-sm font-semibold text-brand-copper">
            Quiénes Somos
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-brand-slate sm:text-4xl">
            Misión, Visión y Valores
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-brand-slate/10 bg-white p-8 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-blue text-white shadow-lg">
              <Target className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-brand-slate">Misión</h3>
            <p className="mt-3 text-base leading-relaxed text-brand-slate/70">
              Garantizar la continuidad operativa y la eficiencia energética de industrias,
              comercios y hogares de la Patagonia, con soluciones electromecánicas, de
              climatización, energía solar y automatización diseñadas, instaladas y mantenidas
              con rigor técnico y respuesta inmediata.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-slate/10 bg-white p-8 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-copper text-white shadow-lg">
              <Eye className="h-7 w-7" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-brand-slate">Visión</h3>
            <p className="mt-3 text-base leading-relaxed text-brand-slate/70">
              Ser el socio técnico de referencia en Neuquén y Vaca Muerta para la transición
              hacia instalaciones más seguras, inteligentes y sustentables, uniendo más de 40
              años de oficio con la tecnología de nuestros partners.
            </p>
          </div>
        </div>

        <h3 className="mt-14 text-center font-display text-2xl font-bold text-brand-slate">
          Nuestros Valores
        </h3>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="group flex items-start gap-4 rounded-2xl border border-brand-slate/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-copper/30 hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-copper group-hover:text-white">
                <v.icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-brand-slate">{v.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-brand-slate/70">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
