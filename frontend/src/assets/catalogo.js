// Imágenes reales recortadas (PNG sobre fondo transparente/blanco)
import imgCodoHH from './catalogo/accesorios_polipropileno/codo_H-H_ginyplas.png';
import imgCodoMH from './catalogo/accesorios_polipropileno/codo_M-H_ginyplas.png';
import imgTeHHH from './catalogo/accesorios_polipropileno/te_H-H-H_ginyplas.png';
import imgTeRed from './catalogo/accesorios_polipropileno/te_red_ginyplas.png';
import imgCuplaHH from './catalogo/accesorios_polipropileno/cupla_rosca_H-H_ginyplas.png';
import imgCuplaRed from './catalogo/accesorios_polipropileno/cupla_red_ginyplas.png';
import imgTaponM from './catalogo/accesorios_polipropileno/tapon_rosca_M_ginyplas.png';
import imgTapaH from './catalogo/accesorios_polipropileno/tapon_rosca_H_ginyplas.png';
import imgEntrerrosca from './catalogo/accesorios_polipropileno/entrerosca_ginyplas.png';
import imgUnionDoble from './catalogo/accesorios_polipropileno/union_doble_ginyplas.png';
import imgConexTanque from './catalogo/accesorios_polipropileno/conex_tanque.png';
import imgNiple from './catalogo/accesorios_polipropileno/niple_ginyplas.png';
import imgBujeRed from './catalogo/accesorios_polipropileno/buje_red_M-H_ginyplas.png';
import imgEntrerroscaRed from './catalogo/accesorios_polipropileno/entrerosca_red_ginyplas.png';
import imgCurvaHH90 from './catalogo/accesorios_polipropileno/curva_H-H_90_ginyplas.png';
import imgCurvaMH90 from './catalogo/accesorios_polipropileno/curva_M-H_90_ginyplas.png';
import imgCurvaHH45 from './catalogo/accesorios_polipropileno/curva_H-H_45_ginyplas.png';
import imgCurvaMH45 from './catalogo/accesorios_polipropileno/curva_M-H_45_ginyplas.png';
import imgCodoRedHH from './catalogo/accesorios_polipropileno/codo_red_H-H_ginyplas.png';
import imgCuplaMH from './catalogo/accesorios_polipropileno/cupla_M-H_ginyplas.png';

import imgCanoBicapaGP from './catalogo/caño_polipropileno/caño_polipropileno_bicapa_ginyplas.png';
import imgCanoBicapaBaires from './catalogo/caño_polipropileno/caño_polipropileno_bicapa_baires.png';
import imgCanoTricapaBaires from './catalogo/caño_polipropileno/caño_polipropileno_tricapa_baires.png';

export const CATEGORIAS = [
  {
    id: 'accesorios-polipropileno',
    name: 'Accesorios de Polipropileno',
    shortName: 'Accesorios PP',
    description:
      'Línea completa roscada para instalaciones de agua fría y caliente: codos, tes, cuplas, niples, curvas, tapones, uniones dobles y conexiones para tanque.',
    image: imgCodoHH,
  },
  {
    id: 'canos-polipropileno',
    name: 'Caños de Polipropileno',
    shortName: 'Caños PP',
    description:
      'Caños roscables bicapa y tricapa en tiras de 4 m y 6 m con alta resistencia térmica y mecánica para obra nueva y reposición.',
    image: imgCanoBicapaGP,
  },
];

export const MARCAS = [
  {
    id: 'gp',
    name: 'GP',
    fullName: 'GP — Ginyplas',
    origin: 'Industria Argentina',
    description:
      'Línea líder en accesorios roscados y caños bicapa de polipropileno virgen. Precisión en roscas y alta durabilidad para instalaciones domiciliarias y comerciales.',
    lines: ['Accesorios de Polipropileno', 'Caños Bicapa 4 m'],
    accent: '#D9532F',
  },
  {
    id: 'baires',
    name: 'Baires',
    fullName: 'Baires — Bairesplast',
    origin: 'Industria Argentina',
    description:
      'Especialistas en cañerías de polipropileno bicapa y tricapa de 6 metros. Mayor espesor de pared, protección UV y rendimiento superior en obra.',
    lines: ['Caños Bicapa 6 m', 'Caños Tricapa 6 m'],
    accent: '#1E3A5F',
  },
];

export const CATALOGO = [
  // ── ACCESORIOS DE POLIPROPILENO (GP) ──
  {
    id: 'codo-hh',
    slug: 'codo-h-h',
    name: 'Codo H-H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCodoHH,
    featured: true,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra - Hembra (90°)',
    description:
      'Codo roscado hembra-hembra a 90° fabricado en polipropileno de alta densidad para cambios de dirección en instalaciones sanitarias.',
    variants: [
      { sku: 'PP 101', measure: '1/2"', label: 'Codo H-H 1/2"' },
      { sku: 'PP 102', measure: '3/4"', label: 'Codo H-H 3/4"' },
      { sku: 'PP 103', measure: '1"', label: 'Codo H-H 1"' },
    ],
  },
  {
    id: 'codo-mh',
    slug: 'codo-m-h',
    name: 'Codo M-H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCodoMH,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Hembra (90°)',
    description:
      'Codo roscado macho-hembra a 90° ideal para empalmes directos sin necesidad de niple intermedio en espacios reducidos.',
    variants: [
      { sku: 'PP 104', measure: '1/2"', label: 'Codo M-H 1/2"' },
      { sku: 'PP 105', measure: '3/4"', label: 'Codo M-H 3/4"' },
      { sku: 'PP 106', measure: '1"', label: 'Codo M-H 1"' },
    ],
  },
  {
    id: 'te-hhh',
    slug: 'te-h-h-h',
    name: 'Te H-H-H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgTeHHH,
    featured: true,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra - Hembra - Hembra (90°)',
    description:
      'Te de derivación triple hembra en polipropileno para distribuir ramales de igual diámetro en redes de agua fría y caliente.',
    variants: [
      { sku: 'PP 107', measure: '1/2"', label: 'Te H-H-H 1/2"' },
      { sku: 'PP 108', measure: '3/4"', label: 'Te H-H-H 3/4"' },
      { sku: 'PP 109', measure: '1"', label: 'Te H-H-H 1"' },
    ],
  },
  {
    id: 'te-reduccion',
    slug: 'te-reduccion',
    name: 'Te Reducción',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgTeRed,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Triple Hembra con Reducción',
    description:
      'Te reductora roscada para derivar líneas secundarias de menor diámetro directamente desde la cañería principal.',
    variants: [
      { sku: 'PP 110', measure: '1/2"x3/4"', label: 'Te Red. 1/2"x3/4"' },
      { sku: 'PP 111', measure: '1"x1/2"', label: 'Te Red. 1"x1/2"' },
      { sku: 'PP 112', measure: '1"x3/4"', label: 'Te Red. 1"x3/4"' },
    ],
  },
  {
    id: 'cupla-rosca-hh',
    slug: 'cupla-rosca-h-h',
    name: 'Cupla Rosca H-H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCuplaHH,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra - Hembra',
    description:
      'Cupla de unión recta rosca hembra-hembra para prolongación de caños y conexión de tramos de igual diámetro.',
    variants: [
      { sku: 'PP 113', measure: '1/2"', label: 'Cupla Rosca H-H 1/2"' },
      { sku: 'PP 114', measure: '3/4"', label: 'Cupla Rosca H-H 3/4"' },
      { sku: 'PP 115', measure: '1"', label: 'Cupla Rosca H-H 1"' },
    ],
  },
  {
    id: 'cupla-reduccion',
    slug: 'cupla-reduccion',
    name: 'Cupla Reducción',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCuplaRed,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra - Hembra Reducida',
    description:
      'Cupla reductora roscada para transiciones seguras entre dos cañerías de distinto diámetro nominal.',
    variants: [
      { sku: 'PP 116', measure: '1/2"x3/8"', label: 'Cupla Red. 1/2"x3/8"' },
      { sku: 'PP 117', measure: '3/4"x1/2"', label: 'Cupla Red. 3/4"x1/2"' },
      { sku: 'PP 118', measure: '1"x1/2"', label: 'Cupla Red. 1"x1/2"' },
      { sku: 'PP 119', measure: '1"x3/4"', label: 'Cupla Red. 1"x3/4"' },
    ],
  },
  {
    id: 'tapon-rosca-m',
    slug: 'tapon-rosca-m',
    name: 'Tapón Rosca M',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgTaponM,
    featured: true,
    material: 'Polipropileno copolímero roscado',
    connection: 'Rosca Macho con cabeza hexagonal',
    description:
      'Tapón rosca macho para cierre hermético de salidas hembra, pruebas hidráulicas y bocas de inspección.',
    variants: [
      { sku: 'PP 120', measure: '1/2"', label: 'Tapón Rosca M 1/2"' },
      { sku: 'PP 121', measure: '3/4"', label: 'Tapón Rosca M 3/4"' },
      { sku: 'PP 122', measure: '1"', label: 'Tapón Rosca M 1"' },
    ],
  },
  {
    id: 'tapa-rosca-h',
    slug: 'tapa-rosca-h',
    name: 'Tapa Rosca H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgTapaH,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Rosca Hembra',
    description:
      'Tapa ciega con rosca hembra para clausurar extremos roscados macho en caños o niples.',
    variants: [
      { sku: 'PP 123', measure: '1/2"', label: 'Tapa Rosca H 1/2"' },
      { sku: 'PP 124', measure: '3/4"', label: 'Tapa Rosca H 3/4"' },
      { sku: 'PP 125', measure: '1"', label: 'Tapa Rosca H 1"' },
    ],
  },
  {
    id: 'entrerrosca',
    slug: 'entrerrosca',
    name: 'Entrerrosca',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgEntrerrosca,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Macho',
    description:
      'Entrerrosca macho-macho con cuerpo central estriado para vincular dos accesorios con rosca hembra de forma compacta.',
    variants: [
      { sku: 'PP 126', measure: '1/2"', label: 'Entrerrosca 1/2"' },
      { sku: 'PP 127', measure: '3/4"', label: 'Entrerrosca 3/4"' },
      { sku: 'PP 128', measure: '1"', label: 'Entrerrosca 1"' },
    ],
  },
  {
    id: 'union-doble',
    slug: 'union-doble',
    name: 'Unión Doble',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgUnionDoble,
    featured: true,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra - Hembra desmontable',
    description:
      'Unión doble desmontable de tres piezas que permite reparar o desarmar tramos de cañería y bombas sin cortar el caño.',
    variants: [
      { sku: 'PP 129', measure: '1/2"', label: 'Unión Doble 1/2"' },
      { sku: 'PP 130', measure: '3/4"', label: 'Unión Doble 3/4"' },
      { sku: 'PP 131', measure: '1"', label: 'Unión Doble 1"' },
    ],
  },
  {
    id: 'conexion-tanque',
    slug: 'conexion-para-tanque',
    name: 'Conexión p/Tanque',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgConexTanque,
    featured: false,
    material: 'Polipropileno copolímero con guarnición',
    connection: 'Brida pasante con contratuerca',
    description:
      'Conexión pasante con brida, goma de sellado y contratuerca para salidas y bajadas de tanques de agua.',
    variants: [
      { sku: 'PP 132', measure: '1/2"', label: 'Conex. p/Tanque 1/2"' },
      { sku: 'PP 133', measure: '3/4"', label: 'Conex. p/Tanque 3/4"' },
      { sku: 'PP 134', measure: '1"', label: 'Conex. p/Tanque 1"' },
    ],
  },
  {
    id: 'niple-1-2',
    slug: 'niple-1-2',
    name: 'Niple 1/2"',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgNiple,
    featured: true,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Macho 1/2" (largos varios)',
    description:
      'Niple de polipropileno diámetro 1/2" con rosca macho en ambos extremos. Disponible en 7 largos estándar desde 6 cm hasta 25 cm.',
    variants: [
      { sku: 'PP 135', measure: '6 cm', label: 'Niple 1/2" x 6 cm' },
      { sku: 'PP 136', measure: '8 cm', label: 'Niple 1/2" x 8 cm' },
      { sku: 'PP 137', measure: '10 cm', label: 'Niple 1/2" x 10 cm' },
      { sku: 'PP 138', measure: '12 cm', label: 'Niple 1/2" x 12 cm' },
      { sku: 'PP 139', measure: '15 cm', label: 'Niple 1/2" x 15 cm' },
      { sku: 'PP 139B', measure: '20 cm', label: 'Niple 1/2" x 20 cm' },
      { sku: 'PP 139C', measure: '25 cm', label: 'Niple 1/2" x 25 cm' },
    ],
  },
  {
    id: 'niple-3-4',
    slug: 'niple-3-4',
    name: 'Niple 3/4"',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgNiple,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Macho 3/4" (largos varios)',
    description:
      'Niple de polipropileno diámetro 3/4" con rosca macho en ambos extremos para bajadas y alimentaciones. Largos de 6 cm a 25 cm.',
    variants: [
      { sku: 'PP 140', measure: '6 cm', label: 'Niple 3/4" x 6 cm' },
      { sku: 'PP 141', measure: '8 cm', label: 'Niple 3/4" x 8 cm' },
      { sku: 'PP 142', measure: '10 cm', label: 'Niple 3/4" x 10 cm' },
      { sku: 'PP 143', measure: '12 cm', label: 'Niple 3/4" x 12 cm' },
      { sku: 'PP 144', measure: '15 cm', label: 'Niple 3/4" x 15 cm' },
      { sku: 'PP 144B', measure: '20 cm', label: 'Niple 3/4" x 20 cm' },
      { sku: 'PP 144C', measure: '25 cm', label: 'Niple 3/4" x 25 cm' },
    ],
  },
  {
    id: 'niple-1',
    slug: 'niple-1',
    name: 'Niple 1"',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgNiple,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Macho 1" (largos varios)',
    description:
      'Niple de polipropileno diámetro 1" con rosca macho en ambos extremos para colectores y troncales de agua. Largos de 6 cm a 25 cm.',
    variants: [
      { sku: 'PP 145', measure: '6 cm', label: 'Niple 1" x 6 cm' },
      { sku: 'PP 146', measure: '8 cm', label: 'Niple 1" x 8 cm' },
      { sku: 'PP 147', measure: '10 cm', label: 'Niple 1" x 10 cm' },
      { sku: 'PP 148', measure: '12 cm', label: 'Niple 1" x 12 cm' },
      { sku: 'PP 149', measure: '15 cm', label: 'Niple 1" x 15 cm' },
      { sku: 'PP 149B', measure: '20 cm', label: 'Niple 1" x 20 cm' },
      { sku: 'PP 149C', measure: '25 cm', label: 'Niple 1" x 25 cm' },
    ],
  },
  {
    id: 'buje-reduccion-mh',
    slug: 'buje-reduccion-m-h',
    name: 'Buje Reducción M-H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgBujeRed,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Rosca Macho exterior / Hembra interior',
    description:
      'Buje reductor macho-hembra con perfil hexagonal para reducir salidas hembra de mayor diámetro ocupando mínimo espacio.',
    variants: [
      { sku: 'PP 150', measure: '1/2"x3/8"', label: 'Buje Red. M-H 1/2"x3/8"' },
      { sku: 'PP 151', measure: '3/4"x1/2"', label: 'Buje Red. M-H 3/4"x1/2"' },
      { sku: 'PP 152', measure: '1"x1/2"', label: 'Buje Red. M-H 1"x1/2"' },
      { sku: 'PP 153', measure: '1"x3/4"', label: 'Buje Red. M-H 1"x3/4"' },
    ],
  },
  {
    id: 'entrerrosca-reduccion',
    slug: 'entrerrosca-reduccion',
    name: 'Entrerrosca Reducción',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgEntrerroscaRed,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Macho Reducido',
    description:
      'Entrerrosca reductora macho-macho para conectar directamente dos accesorios hembra de diferente diámetro.',
    variants: [
      { sku: 'PP 154', measure: '3/4"x1/2"', label: 'Entrerrosca Red. 3/4"x1/2"' },
      { sku: 'PP 155', measure: '1"x1/2"', label: 'Entrerrosca Red. 1"x1/2"' },
      { sku: 'PP 156', measure: '1"x3/4"', label: 'Entrerrosca Red. 1"x3/4"' },
    ],
  },
  {
    id: 'curva-hh-90',
    slug: 'curva-h-h-90',
    name: 'Curva H-H 90°',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCurvaHH90,
    featured: true,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra - Hembra (Radio amplio 90°)',
    description:
      'Curva hembra-hembra a 90° de radio suave que minimiza la pérdida de carga hidráulica en comparación con un codo convencional.',
    variants: [
      { sku: 'PP 157', measure: '1/2"', label: 'Curva H-H 90° 1/2"' },
      { sku: 'PP 158', measure: '3/4"', label: 'Curva H-H 90° 3/4"' },
      { sku: 'PP 159', measure: '1"', label: 'Curva H-H 90° 1"' },
    ],
  },
  {
    id: 'curva-mh-90',
    slug: 'curva-m-h-90',
    name: 'Curva M-H 90°',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCurvaMH90,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Hembra (90°)',
    description:
      'Curva macho-hembra a 90° de flujo fluido para empalmes directos sobre bocas hembra con menor pérdida de presión.',
    variants: [
      { sku: 'PP 160', measure: '1/2"', label: 'Curva M-H 90° 1/2"' },
      { sku: 'PP 161', measure: '3/4"', label: 'Curva M-H 90° 3/4"' },
      { sku: 'PP 162', measure: '1"', label: 'Curva M-H 90° 1"' },
    ],
  },
  {
    id: 'curva-hh-45',
    slug: 'curva-h-h-45',
    name: 'Curva H-H 45°',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCurvaHH45,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra - Hembra (45°)',
    description:
      'Curva roscada hembra-hembra a 45° para desvíos suaves y sorteos de obstáculos en pared o contrapiso.',
    variants: [
      { sku: 'PP 163', measure: '1/2"', label: 'Curva H-H 45° 1/2"' },
      { sku: 'PP 164', measure: '3/4"', label: 'Curva H-H 45° 3/4"' },
      { sku: 'PP 165', measure: '1"', label: 'Curva H-H 45° 1"' },
    ],
  },
  {
    id: 'curva-mh-45',
    slug: 'curva-m-h-45',
    name: 'Curva M-H 45°',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCurvaMH45,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Hembra (45°)',
    description:
      'Curva roscada macho-hembra a 45° para desvíos angulares compactos directamente desde accesorios hembra.',
    variants: [
      { sku: 'PP 166', measure: '1/2"', label: 'Curva M-H 45° 1/2"' },
      { sku: 'PP 167', measure: '3/4"', label: 'Curva M-H 45° 3/4"' },
      { sku: 'PP 168', measure: '1"', label: 'Curva M-H 45° 1"' },
    ],
  },
  {
    id: 'codo-reduccion-hh',
    slug: 'codo-reduccion-h-h',
    name: 'Codo Reducción H-H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCodoRedHH,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Hembra 3/4" a Hembra 1/2" (90°)',
    description:
      'Codo reductor a 90° hembra-hembra para cambiar de dirección y reducir simultáneamente de 3/4" a 1/2".',
    variants: [
      { sku: 'PP 169', measure: '3/4"x1/2"', label: 'Codo Red. H-H 3/4"x1/2"' },
    ],
  },
  {
    id: 'cupla-mh',
    slug: 'cupla-m-h',
    name: 'Cupla M-H',
    brand: 'GP',
    category: 'Accesorios de Polipropileno',
    image: imgCuplaMH,
    featured: false,
    material: 'Polipropileno copolímero roscado',
    connection: 'Macho - Hembra 1/2"',
    description:
      'Cupla prolongadora macho-hembra de 1/2" ideal para separar llaves de paso o salvar profundidad en revestimientos.',
    variants: [
      { sku: 'PP 170', measure: '1/2"', label: 'Cupla M-H 1/2"' },
    ],
  },

  // ── CAÑOS DE POLIPROPILENO (GP y BAIRES) ──
  {
    id: 'cano-pp-bicapa-4m-gp',
    slug: 'cano-polipropileno-bicapa-4m-gp',
    name: 'Caño Polipropileno Bicapa 4 m',
    brand: 'GP',
    category: 'Caños de Polipropileno',
    image: imgCanoBicapaGP,
    featured: true,
    material: 'Polipropileno Bicapa (tira x 4 metros)',
    connection: 'Roscado en ambos extremos',
    description:
      'Caño de polipropileno bicapa en tira de 4 metros marca GP. Interior sanitario blanco de baja rugosidad y exterior marrón de alta resistencia.',
    variants: [
      { sku: 'PP 200', measure: '1/2" x 2.8', label: 'Caño PP Bicapa 1/2" x 2.8 x 4 m' },
      { sku: 'PP 201', measure: '3/4" x 3.5', label: 'Caño PP Bicapa 3/4" x 3.5 x 4 m' },
      { sku: 'PP 202', measure: '1" x 3.9', label: 'Caño PP Bicapa 1" x 3.9 x 4 m' },
    ],
  },
  {
    id: 'cano-pp-bicapa-6m-baires',
    slug: 'cano-polipropileno-bicapa-6m-baires',
    name: 'Caño Polipropileno Bicapa 6 m',
    brand: 'Baires',
    category: 'Caños de Polipropileno',
    image: imgCanoBicapaBaires,
    featured: false,
    material: 'Polipropileno Bicapa (tira x 6 metros)',
    connection: 'Roscado en ambos extremos',
    description:
      'Caño roscable bicapa en tiras de 6 metros marca Baires (Bairesplast), ideal para grandes tendidos con menor cantidad de cuplas.',
    variants: [
      { sku: 'PP 210', measure: '1/2" x 2.8', label: 'Caño PP Bicapa 1/2" x 2.8 x 6 m' },
      { sku: 'PP 211', measure: '3/4" x 3.5', label: 'Caño PP Bicapa 3/4" x 3.5 x 6 m' },
      { sku: 'PP 212', measure: '1" x 3.9', label: 'Caño PP Bicapa 1" x 3.9 x 6 m' },
    ],
  },
  {
    id: 'cano-pp-tricapa-6m-baires',
    slug: 'cano-polipropileno-tricapa-6m-baires',
    name: 'Caño Polipropileno Tricapa 6 m',
    brand: 'Baires',
    category: 'Caños de Polipropileno',
    image: imgCanoTricapaBaires,
    featured: true,
    material: 'Polipropileno Tricapa reforzado (tira x 6 metros)',
    connection: 'Roscado en ambos extremos',
    description:
      'Caño roscable tricapa de 6 metros marca Baires con capa intermedia reforzada para máxima resistencia a temperatura, presión e intemperie.',
    variants: [
      { sku: 'PP 215', measure: '1/2" x 3', label: 'Caño PP Tricapa 1/2" x 3 x 6 m' },
      { sku: 'PP 216', measure: '3/4" x 3.2', label: 'Caño PP Tricapa 3/4" x 3.2 x 6 m' },
      { sku: 'PP 217', measure: '1" x 3.5', label: 'Caño PP Tricapa 1" x 3.5 x 6 m' },
    ],
  },
];

// Helpers de normalización y búsqueda inteligente (incluye coincidencia exacta/parcial por SKU)
export const normalizeText = (value = '') =>
  value
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

export const normalizeSku = (value = '') =>
  normalizeText(value).replace(/\s+/g, '');

/**
 * Busca si un texto coincide con alguna variante específica de un producto (por SKU o medida).
 * Ej: "PP 138" o "pp138" devuelve la variante { sku: 'PP 138', measure: '12 cm', ... }.
 */
export const findMatchingVariant = (product, query) => {
  const q = normalizeText(query);
  const qCompact = normalizeSku(query);
  if (!q) return null;

  // 1. Coincidencia exacta de SKU (con o sin espacio)
  const exactSku = product.variants.find(
    (v) => normalizeSku(v.sku) === qCompact || normalizeText(v.sku) === q
  );
  if (exactSku) return exactSku;

  // 2. Coincidencia parcial de SKU (ej: "138" o "PP 13")
  const partialSku = product.variants.find(
    (v) => normalizeSku(v.sku).includes(qCompact) || normalizeText(v.sku).includes(q)
  );
  if (partialSku) return partialSku;

  // 3. Coincidencia por medida o etiqueta de variante
  const byMeasure = product.variants.find(
    (v) => normalizeText(v.measure).includes(q) || normalizeText(v.label).includes(q)
  );
  return byMeasure || null;
};

export const MEDIDAS_FILTRO = [
  { id: '1/2"', label: 'Diámetro 1/2"' },
  { id: '3/4"', label: 'Diámetro 3/4"' },
  { id: '1"', label: 'Diámetro 1"' },
  { id: 'reducciones', label: 'Reducciones' },
  { id: 'niples-cm', label: 'Niples (6 a 25 cm)' },
];

export const matchesMeasureFilter = (product, measureFilter) => {
  if (!measureFilter) return { matched: true, variant: null };

  if (measureFilter === 'reducciones') {
    const variant = product.variants.find((v) => v.measure.includes('x') && v.measure.includes('"') && !v.measure.includes(' x '));
    return { matched: Boolean(variant), variant: variant || null };
  }

  if (measureFilter === 'niples-cm') {
    const variant = product.variants.find((v) => v.measure.includes('cm'));
    return { matched: Boolean(variant), variant: variant || null };
  }

  // Exact diameter match (e.g. '1/2"', '3/4"', '1"') on variant measure, pipe measure, or niple product title
  const exactVariant = product.variants.find(
    (v) =>
      v.measure === measureFilter ||
      v.measure.startsWith(`${measureFilter} `) ||
      v.measure.includes(`${measureFilter}x`) ||
      v.measure.endsWith(`x${measureFilter}`)
  );
  if (exactVariant) return { matched: true, variant: exactVariant };

  if (product.name.includes(measureFilter)) {
    return { matched: true, variant: product.variants[0] || null };
  }

  return { matched: false, variant: null };
};

/**
 * Filtra el catálogo por query (nombre, marca, categoría, SKU o medida), categoría, marca y medida.
 * Retorna [{ product, matchedVariant }].
 */
export const filterCatalog = ({ query = '', category = '', brand = '', measure = '' } = {}) => {
  const q = normalizeText(query);
  const qCompact = normalizeSku(query);

  return CATALOGO.reduce((acc, product) => {
    if (category && product.category !== category) return acc;
    if (brand && product.brand !== brand) return acc;

    const measureCheck = matchesMeasureFilter(product, measure);
    if (!measureCheck.matched) return acc;

    if (!q) {
      acc.push({ product, matchedVariant: measure ? measureCheck.variant : null });
      return acc;
    }

    const matchedVariant = findMatchingVariant(product, q);
    const inName = normalizeText(product.name).includes(q);
    const inBrand = normalizeText(product.brand).includes(q);
    const inCategory = normalizeText(product.category).includes(q);
    const inDesc = normalizeText(product.description).includes(q);
    const inSku = product.variants.some((v) => normalizeSku(v.sku).includes(qCompact));

    if (matchedVariant || inName || inBrand || inCategory || inDesc || inSku) {
      acc.push({ product, matchedVariant: matchedVariant || measureCheck.variant });
    }
    return acc;
  }, []);
};

export const getTotalSkusCount = () =>
  CATALOGO.reduce((sum, item) => sum + item.variants.length, 0);

export const getProductBySlug = (slug) =>
  CATALOGO.find((p) => p.slug === slug || p.id === slug);

export default CATALOGO;
