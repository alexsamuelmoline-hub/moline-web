import { useEffect, useState } from 'react';
import {
  GraduationCap,
  Monitor,
  Wrench,
  ShieldCheck,
  Lock,
  CheckCircle2,
  MessageCircle,
  AlertTriangle,
  CalendarDays,
  CreditCard,
  ArrowLeft,
} from 'lucide-react';
import {
  CURSOS,
  PRECIOS,
  MP_LINKS,
  LEYENDA,
  FECHA_INICIO,
  FORMSPREE_ENDPOINT,
  fmt,
} from '@/data/escuela';

interface Props {
  onNavigateHome: () => void;
}

type Pago = 'cuotas' | 'unico';

const empty = {
  nombre: '',
  dni: '',
  nacimiento: '',
  email: '',
  telefono: '',
  localidad: '',
  estudios: '',
  pago: '' as Pago | '',
};

function edad(fecha: string) {
  const d = new Date(fecha);
  if (isNaN(d.getTime())) return 0;
  const hoy = new Date();
  let e = hoy.getFullYear() - d.getFullYear();
  const m = hoy.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < d.getDate())) e--;
  return e;
}

export default function EscuelaPage({ onNavigateHome }: Props) {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const set = (k: keyof typeof empty) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setF({ ...f, [k]: e.target.value });

  const validate = () => {
    const er: Record<string, string> = {};
    if (!f.nombre.trim()) er.nombre = 'Ingresá tu nombre y apellido';
    if (!/^\d{7,9}$/.test(f.dni.replace(/\./g, ''))) er.dni = 'Ingresá un DNI válido (solo números)';
    if (!f.nacimiento) er.nacimiento = 'Ingresá tu fecha de nacimiento';
    else if (edad(f.nacimiento) < 16) er.nacimiento = 'Hay que tener 16 años o más';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Ingresá un email válido';
    if (!f.telefono.trim()) er.telefono = 'Ingresá tu teléfono o WhatsApp';
    if (!f.localidad.trim()) er.localidad = 'Ingresá tu localidad';
    if (!f.estudios) er.estudios = 'Elegí tu nivel de estudios';
    if (!f.pago) er.pago = 'Elegí una forma de pago';
    return er;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;
    setSending(true);
    setSendError('');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Inscripción Escuela de Oficios - Curso 1 Electricidad - ${f.nombre}`,
          _replyto: f.email,
          Curso: 'Curso 1 - Electricidad',
          'Nombre y apellido': f.nombre,
          DNI: f.dni,
          'Fecha de nacimiento': f.nacimiento,
          Email: f.email,
          'Teléfono / WhatsApp': f.telefono,
          Localidad: f.localidad,
          'Nivel de estudios': f.estudios,
          'Forma de pago':
            f.pago === 'cuotas'
              ? `Matrícula ${fmt(PRECIOS.matricula)} + ${PRECIOS.cuotas} cuotas de ${fmt(PRECIOS.cuota)}`
              : `Pago único ${fmt(PRECIOS.pagoUnico)} (${PRECIOS.descuento}% de descuento)`,
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      window.scrollTo({ top: document.getElementById('inscripcion')?.offsetTop ?? 0, behavior: 'smooth' });
    } catch {
      setSendError('No pudimos enviar la inscripción. Probá de nuevo o escribinos por WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  const waPago = `https://wa.me/5492995809928?text=${encodeURIComponent(
    `Hola, soy ${f.nombre} (DNI ${f.dni}). Me inscribí al Curso 1 - Electricidad de la Escuela de Oficios Moliné y quiero pagar ${
      f.pago === 'unico' ? 'en un pago único' : 'la matrícula y las cuotas'
    }.`
  )}`;
  const waConsulta = `https://wa.me/5492995809928?text=${encodeURIComponent(
    'Hola, quiero consultar por la Escuela de Oficios Moliné.'
  )}`;

  const input =
    'mt-1 w-full rounded-xl border border-brand-slate/15 bg-white px-4 py-3 text-sm text-brand-slate outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20';
  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p className="mt-1 text-xs text-red-500">{errors[k]}</p> : null;

  const PayButton = ({ href, label }: { href: string; label: string }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#009ee3] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
    >
      <CreditCard className="h-5 w-5" /> {label}
    </a>
  );

  return (
    <main className="min-h-screen bg-brand-light pt-20">
      {/* Hero */}
      <section className="bg-brand-blue py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <button
            onClick={onNavigateHome}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Volver a Moliné Electromecánica
          </button>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-copper">
            <GraduationCap className="h-4 w-4" /> Escuela de Oficios Moliné
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Aprendé un oficio con quienes lo hacen todos los días
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75">
            Un trayecto de 4 cursos correlativos: teoría online por Google
            Classroom y prácticas presenciales en nuestro taller de Neuquén,
            sábados alternos.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-white/10 px-4 py-2">
              Inscripción abierta: Curso 1 – Electricidad
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <CalendarDays className="h-4 w-4" /> Inicio: {FECHA_INICIO}
            </span>
          </div>
          <p className="mt-8 flex items-start gap-2 rounded-xl border border-amber-300/40 bg-amber-400/10 px-4 py-3 text-sm font-semibold text-amber-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" /> {LEYENDA}
          </p>
        </div>
      </section>

      {/* Modalidad */}
      <section className="py-14">
        <div className="mx-auto grid max-w-5xl gap-5 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { icon: Monitor, t: 'Teoría online', d: 'Clases y material en Google Classroom, a tu ritmo.' },
            { icon: Wrench, t: 'Prácticas en taller', d: 'Sábados alternos, presencial en Neuquén, con herramientas reales.' },
            { icon: ShieldCheck, t: 'Seguridad incluida', d: 'Todos los cursos incluyen Seguridad e Higiene Laboral y Trabajo en Altura.' },
          ].map(({ icon: I, t, d }) => (
            <div key={t} className="rounded-2xl bg-white p-6 shadow-sm">
              <I className="h-8 w-8 text-brand-copper" />
              <h3 className="mt-3 font-display text-lg font-bold text-brand-slate">{t}</h3>
              <p className="mt-1 text-sm text-brand-slate/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trayecto */}
      <section className="pb-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-brand-slate">El trayecto</h2>
          <p className="mt-2 text-brand-slate/65">
            Los cursos son correlativos: cada uno se habilita al aprobar el anterior.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {CURSOS.map((c) => (
              <div
                key={c.n}
                className={`rounded-2xl border p-6 ${
                  c.abierto ? 'border-brand-copper bg-white shadow-md' : 'border-brand-slate/10 bg-white/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-brand-copper">Curso {c.n}</span>
                  {c.abierto ? (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      Inscripción abierta
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-slate/5 px-3 py-1 text-xs font-medium text-brand-slate/50">
                      <Lock className="h-3 w-3" /> Próximamente
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-brand-slate">{c.nombre}</h3>
                <p className="mt-1 text-sm text-brand-slate/65">
                  {c.duracion} · {c.horas} horas
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precio */}
      <section className="pb-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-brand-slate">Curso 1 – Electricidad: inversión</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-brand-slate">En cuotas</h3>
              <p className="mt-3 text-3xl font-bold text-brand-blue">
                {PRECIOS.cuotas} x {fmt(PRECIOS.cuota)}
              </p>
              <p className="mt-1 text-sm text-brand-slate/65">
                + matrícula de {fmt(PRECIOS.matricula)}. Total {fmt(PRECIOS.total)}.
              </p>
            </div>
            <div className="relative rounded-2xl border-2 border-brand-copper bg-white p-6 shadow-md">
              <span className="absolute -top-3 right-5 rounded-full bg-brand-copper px-3 py-1 text-xs font-bold text-white">
                {PRECIOS.descuento}% OFF
              </span>
              <h3 className="font-display text-lg font-bold text-brand-slate">Pago único</h3>
              <p className="mt-3 text-3xl font-bold text-brand-blue">{fmt(PRECIOS.pagoUnico)}</p>
              <p className="mt-1 text-sm text-brand-slate/65">
                Matrícula y todas las cuotas en un solo pago.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-brand-slate/65">
            Requisitos: tener 16 años o más y el ciclo básico del secundario completo.
          </p>
        </div>
      </section>

      {/* Inscripción */}
      <section id="inscripcion" className="pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
            {sent ? (
              <div className="flex flex-col items-center p-10 text-center">
                <CheckCircle2 className="h-14 w-14 text-green-500" />
                <h2 className="mt-4 font-display text-2xl font-bold text-brand-slate">
                  ¡Recibimos tu inscripción, {f.nombre.split(' ')[0]}!
                </h2>
                <p className="mt-3 max-w-md text-brand-slate/65">
                  Para reservar tu lugar, completá el pago.
                  {f.pago === 'cuotas'
                    ? ` Primero la matrícula (${fmt(PRECIOS.matricula)}) y después te suscribís a las ${PRECIOS.cuotas} cuotas mensuales de ${fmt(PRECIOS.cuota)}.`
                    : ` Pago único de ${fmt(PRECIOS.pagoUnico)}.`}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {f.pago === 'cuotas' && MP_LINKS.matricula && (
                    <PayButton href={MP_LINKS.matricula} label={`Pagar matrícula ${fmt(PRECIOS.matricula)}`} />
                  )}
                  {f.pago === 'cuotas' && MP_LINKS.suscripcionCuotas && (
                    <PayButton href={MP_LINKS.suscripcionCuotas} label="Suscribirme a las cuotas" />
                  )}
                  {f.pago === 'unico' && MP_LINKS.pagoUnico && (
                    <PayButton href={MP_LINKS.pagoUnico} label={`Pagar ${fmt(PRECIOS.pagoUnico)}`} />
                  )}
                  {((f.pago === 'cuotas' && !MP_LINKS.matricula) ||
                    (f.pago === 'unico' && !MP_LINKS.pagoUnico)) && (
                    <a
                      href={waPago}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
                    >
                      <MessageCircle className="h-5 w-5" /> Coordinar el pago por WhatsApp
                    </a>
                  )}
                </div>
                <p className="mt-4 text-xs text-brand-slate/50">Pagos procesados por Mercado Pago.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="p-8 sm:p-10">
                <h2 className="font-display text-2xl font-bold text-brand-slate">
                  Inscripción – Curso 1 Electricidad
                </h2>
                <p className="mt-1 text-sm text-brand-slate/60">
                  Completá tus datos. Usá un Gmail: ahí te llega el acceso a Google Classroom.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium text-brand-slate sm:col-span-2">
                    Nombre y apellido
                    <input className={input} value={f.nombre} onChange={set('nombre')} autoComplete="name" />
                    <Err k="nombre" />
                  </label>
                  <label className="text-sm font-medium text-brand-slate">
                    DNI
                    <input className={input} value={f.dni} onChange={set('dni')} inputMode="numeric" />
                    <Err k="dni" />
                  </label>
                  <label className="text-sm font-medium text-brand-slate">
                    Fecha de nacimiento
                    <input type="date" className={input} value={f.nacimiento} onChange={set('nacimiento')} />
                    <Err k="nacimiento" />
                  </label>
                  <label className="text-sm font-medium text-brand-slate">
                    Email (Gmail)
                    <input type="email" className={input} value={f.email} onChange={set('email')} autoComplete="email" />
                    <Err k="email" />
                  </label>
                  <label className="text-sm font-medium text-brand-slate">
                    Teléfono / WhatsApp
                    <input type="tel" className={input} value={f.telefono} onChange={set('telefono')} autoComplete="tel" />
                    <Err k="telefono" />
                  </label>
                  <label className="text-sm font-medium text-brand-slate">
                    Localidad
                    <input className={input} value={f.localidad} onChange={set('localidad')} />
                    <Err k="localidad" />
                  </label>
                  <label className="text-sm font-medium text-brand-slate">
                    Nivel de estudios
                    <select className={input} value={f.estudios} onChange={set('estudios')}>
                      <option value="">Elegí una opción</option>
                      <option>Ciclo básico secundario completo</option>
                      <option>Secundario completo</option>
                      <option>Terciario o universitario (en curso o completo)</option>
                    </select>
                    <Err k="estudios" />
                  </label>
                </div>
                <fieldset className="mt-6">
                  <legend className="text-sm font-medium text-brand-slate">Forma de pago</legend>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {([
                      ['cuotas', `Matrícula ${fmt(PRECIOS.matricula)} + ${PRECIOS.cuotas} cuotas de ${fmt(PRECIOS.cuota)}`],
                      ['unico', `Pago único ${fmt(PRECIOS.pagoUnico)} (${PRECIOS.descuento}% off)`],
                    ] as [Pago, string][]).map(([v, l]) => (
                      <label
                        key={v}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                          f.pago === v ? 'border-brand-blue bg-brand-blue/5' : 'border-brand-slate/15'
                        }`}
                      >
                        <input type="radio" name="pago" value={v} checked={f.pago === v} onChange={set('pago')} />
                        {l}
                      </label>
                    ))}
                  </div>
                  <Err k="pago" />
                </fieldset>
                {sendError && <p className="mt-4 text-sm text-red-500">{sendError}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-6 w-full rounded-full bg-brand-copper px-6 py-3.5 text-base font-semibold text-white shadow-lg transition hover:scale-[1.02] disabled:opacity-60"
                >
                  {sending ? 'Enviando…' : 'Enviar inscripción'}
                </button>
                <p className="mt-4 text-center text-xs font-semibold text-brand-slate/60">{LEYENDA}</p>
                <p className="mt-2 text-center text-xs text-brand-slate/50">
                  ¿Dudas?{' '}
                  <a href={waConsulta} target="_blank" rel="noopener noreferrer" className="underline">
                    Escribinos por WhatsApp
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
