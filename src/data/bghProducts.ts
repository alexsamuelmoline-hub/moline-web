export interface BghProduct {
  name: string;
  description: string;
  image: string;
  url: string;
}

export interface BghProductGroup {
  title: string;
  products: BghProduct[];
}

const P = 'https://ecosmart.bgh.com.ar/producto';
const I = '/images/bgh';

export const bghProductsByUnit: Record<number, BghProductGroup[]> = {
  2: [
    {
      title: 'Paneles solares',
      products: [
        { name: 'Paneles JA Solar', description: 'Módulos fotovoltaicos de alta eficiencia para uso residencial, comercial e industrial.', image: `${I}/jasolar.webp`, url: `${P}/ja-solar/` },
        { name: 'Paneles Trina Solar', description: 'Módulos fotovoltaicos de primera línea para parques y techos.', image: `${I}/trina.webp`, url: `${P}/trina-solar/` },
      ],
    },
    {
      title: 'Inversores',
      products: [
        { name: 'Inversor On Grid Residencial Monofásico', description: 'Conexión a red para viviendas y pequeños comercios.', image: `${I}/monofasico.webp`, url: `${P}/inversor-on-grid-residencial-monofasico/` },
        { name: 'Inversor Residencial Híbrido', description: 'Generación solar con acumulación en baterías.', image: `${I}/Inversor-Residencial-Hibrido-2.webp`, url: `${P}/inversor-residencial-hibrido/` },
        { name: 'Inversor On Grid Trifásico', description: 'Instalaciones comerciales conectadas a red.', image: `${I}/Inversor-On-Grid-Trifasico.webp`, url: `${P}/inversor-on-grid-trifasico/` },
        { name: 'Inversor Híbrido Trifásico', description: 'Sistemas trifásicos con respaldo y almacenamiento.', image: `${I}/Inversor-hibrido-Trifasico-1.webp`, url: `${P}/inversor-hibrido-trifasico/` },
        { name: 'Inversor On Grid Industrial', description: 'Plantas industriales y parques solares de gran potencia.', image: `${I}/Inversor-on-grid-industrial.webp`, url: `${P}/inversor-on-grid-industrial-2/` },
        { name: 'Inversor Híbrido Industrial', description: 'Potencia industrial con integración de baterías (BESS).', image: `${I}/Inversor-hibrido-industrial.webp`, url: `${P}/inversor-hibrido-industrial/` },
        { name: 'Inversor Huawei On Grid Industrial', description: 'Línea Huawei para proyectos industriales conectados a red.', image: `${I}/huawei.webp`, url: `${P}/inversor-huawei-on-grid-industrial/` },
      ],
    },
    {
      title: 'Almacenamiento y estaciones de energía',
      products: [
        { name: 'River 3', description: 'Estación de energía portátil compacta.', image: `${I}/River-3-1.webp`, url: `${P}/river-3/` },
        { name: 'River 3 Max Plus', description: 'Estación portátil con batería ampliada.', image: `${I}/River-3-Max-Plus-1.webp`, url: `${P}/river-3-max-plus/` },
        { name: 'River 2 Pro', description: 'Respaldo portátil para equipos y campamentos.', image: `${I}/River-2-Pro-1.webp`, url: `${P}/river-2-pro/` },
        { name: 'Delta 2', description: 'Estación de energía de mayor capacidad, ampliable.', image: `${I}/delta-2-1.webp`, url: `${P}/delta-2/` },
      ],
    },
    {
      title: 'Solar térmico y bombeo',
      products: [
        { name: 'Colectores Solares', description: 'Agua caliente sanitaria (ACS) y climatización de piscinas.', image: `${I}/Colectores-Solares.webp`, url: `${P}/colectores-solares/` },
        { name: 'Bombas Solares', description: 'Bombeo de agua alimentado por energía solar.', image: `${I}/bombas-solares-1.webp`, url: `${P}/bombas-solares/` },
      ],
    },
  ],
  3: [
    {
      title: 'Residencial',
      products: [
        { name: 'MiniSplit Inverter', description: 'Frío y calor eficiente para hogares y oficinas.', image: `${I}/minisplit-inverter-1.webp`, url: `${P}/minisplit-inverter/` },
        { name: 'MultiSplit ZEN', description: 'Varias unidades interiores con una sola exterior.', image: `${I}/multisplit-zen.webp`, url: `${P}/multisplit-zen-inverter/` },
        { name: 'Mini VRF', description: 'Refrigerante variable para viviendas grandes y locales.', image: `${I}/mini-vrf-1.webp`, url: `${P}/mini-vrf/` },
      ],
    },
    {
      title: 'Comercial liviano',
      products: [
        { name: 'Piso Techo Inverter', description: 'Equipos de gran caudal para locales y salones.', image: `${I}/pisotecho-1.webp`, url: `${P}/piso-techo-inverter/` },
        { name: 'Baja Silueta Inverter', description: 'Unidad para conductos ocultos en cielorraso.', image: `${I}/bajasilueta-1.webp`, url: `${P}/baja-silueta-inverter/` },
        { name: 'Cassette Inverter', description: 'Distribución de aire en 4 vías para oficinas y comercios.', image: `${I}/cassette-1.webp`, url: `${P}/cassette-inverter/` },
        { name: 'Multiposición Inverter', description: 'Instalación vertical u horizontal según el espacio.', image: `${I}/Multiposicion-1.webp`, url: `${P}/multiposicion-inverter/` },
      ],
    },
    {
      title: 'Comercial e industrial',
      products: [
        { name: 'Rooftop', description: 'Equipos compactos para supermercados, naves y grandes superficies.', image: `${I}/rooftop-1.webp`, url: `${P}/rooftop/` },
        { name: 'Separado Comercial Power Split', description: 'Equipos separados de alta capacidad.', image: `${I}/Separado-comercial-1-1.webp`, url: `${P}/separado-comercial-serie-power-split/` },
        { name: 'Chiller Modular', description: 'Enfriadoras de agua modulares On/Off e Inverter.', image: `${I}/chiller-modular-2.webp`, url: `${P}/modular-on-off-e-inverter/` },
        { name: 'VRF Pro', description: 'Sistemas de refrigerante variable para edificios.', image: `${I}/VRF-Pro-3.webp`, url: `${P}/vrf-pro-refrigerante-variable/` },
        { name: 'Mitsubishi City Multi', description: 'VRF Mitsubishi para grandes proyectos.', image: `${I}/mitsu-1.webp`, url: `${P}/mitsubishi-city-multi-refrigerante-variable/` },
      ],
    },
    {
      title: 'Calefacción y agua caliente',
      products: [
        { name: 'Aerotermia Compact b-thermal', description: 'Bomba de calor para calefacción y agua caliente.', image: `${I}/Compact-1.webp`, url: `${P}/b-thermal/` },
        { name: 'Split Box b-thermal', description: 'Aerotermia en formato split para viviendas.', image: `${I}/Split-Box.webp`, url: `${P}/split-box-y-split-box-16-kw-thermal-residential/` },
        { name: 'Pool Comfort b-thermal', description: 'Climatización eficiente de piscinas.', image: `${I}/Pool-Comfort-b-thermal-1.webp`, url: `${P}/pool-comfort-b-thermal/` },
        { name: 'Calderas Vesta 24 y 32', description: 'Calderas murales a gas para calefacción y ACS.', image: `${I}/Caldera-Vesta24-1.webp`, url: `${P}/caldera-vesta-24/` },
        { name: 'Piso Radiante', description: 'Calefacción por piso con tubería PEX.', image: `${I}/piso-radiante.webp`, url: `${P}/piso-radiante/` },
        { name: 'Toalleros y Radiadores', description: 'Emisores para sistemas de calefacción por agua.', image: `${I}/toalleros-y-radiadores-1.webp`, url: `${P}/toallero-y-radiadores/` },
      ],
    },
  ],
};
