import React, { useState, useEffect } from 'react';
import { Calculator, Info, AlertTriangle, CheckCircle, Settings2, Train, Layers, ThermometerSnowflake, Activity, Ruler, GripHorizontal, Printer } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TRAVIESAS = [
  { material: 'Hormigón', modelo: 'AI/AE', anchos: ['1.435 mm'], perfiles: ['60E1'], cargaVelocidad: [{ carga: 25, vel: 160 }, { carga: 22.5, vel: 350 }], sujeciones: ['VM', 'VE', 'VA', 'V60', 'V80'] },
  { material: 'Hormigón', modelo: 'PR/TR (Polivalente)', anchos: ['1.435 mm', '1.668 mm'], perfiles: ['54E1', '60E1'], cargaVelocidad: [{ carga: 25, vel: 160 }, { carga: 22.5, vel: 350 }], sujeciones: ['VO', 'VM', 'VE', 'VA', 'V60', 'V80'] },
  { material: 'Hormigón', modelo: 'AM/SR/SI/TM', anchos: ['Mixto'], perfiles: ['54E1', '60E1'], cargaVelocidad: [{ carga: 25, vel: 160 }, { carga: 22.5, vel: 350 }], sujeciones: ['VM', 'VE', 'VA', 'V60', 'V80'] },
  { material: 'Hormigón', modelo: 'MR', anchos: ['1.668 mm'], perfiles: ['54E1', '60E1'], cargaVelocidad: [{ carga: 22.5, vel: 220 }], sujeciones: ['VO', 'VM', 'VE', 'VA', 'V60', 'V80'] },
  { material: 'Hormigón', modelo: 'MM/RM', anchos: ['1.000 mm'], perfiles: ['45E3', '54E1'], cargaVelocidad: [{ carga: 20, vel: 120 }], sujeciones: ['VO', 'VM', 'VE', 'VA'] },
  { material: 'Hormigón', modelo: 'RP (Polivalente)', anchos: ['1.435 mm', '1.668 mm'], perfiles: ['54E1', '60E1'], cargaVelocidad: [{ carga: 25, vel: 90 }, { carga: 22.5, vel: 140 }, { carga: 18, vel: 200 }], sujeciones: ['VO', 'VM', 'VE', 'VA', 'V60', 'V80'] },
  { material: 'Madera', modelo: 'Ancho Ibérico', anchos: ['1.668 mm'], perfiles: ['45E3', '54E1', '60E1'], cargaVelocidad: [{ carga: 22.5, vel: 160 }], sujeciones: ['KD', 'V3', 'V12'] },
  { material: 'Madera', modelo: 'Ancho Estándar', anchos: ['1.435 mm'], perfiles: ['54E1', '60E1'], cargaVelocidad: [{ carga: 22.5, vel: 160 }], sujeciones: ['KD', 'V3', 'V12'] },
  { material: 'Madera', modelo: 'Ancho Mixto', anchos: ['Mixto'], perfiles: ['54E1', '60E1'], cargaVelocidad: [{ carga: 22.5, vel: 160 }], sujeciones: ['KD', 'V3', 'V12'] },
  { material: 'Madera', modelo: 'Ancho Métrico', anchos: ['1.000 mm'], perfiles: ['45E3', '54E1'], cargaVelocidad: [{ carga: 22.5, vel: 160 }], sujeciones: ['KD', 'V3', 'V12'] }
];

const RENFE_DATA = [
  { category: 'Locomotoras', name: 'S-251', weight: 138.0 },
  { category: 'Locomotoras', name: 'S-256 (Euro6000)', weight: 120.0 },
  { category: 'Locomotoras', name: 'S-252 (Monocorriente)', weight: 86.0 },
  { category: 'Locomotoras', name: 'S-252 (Bicorriente)', weight: 90.0 },
  { category: 'Locomotoras', name: 'S-253', weight: 87.0 },
  { category: 'Locomotoras', name: 'S-333 / 333.3', weight: 120.0 },
  
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-100', weight: 392.0, maxWeight: 421.5 },
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-102 / S-112', weight: 322.0 },
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-103 (Velaro)', weight: 0 },
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-106 (Avril)', weight: 392.0 },
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-114', weight: 0 },
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-120', weight: 225.0 },
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-130', weight: 312.0 },
  { category: 'Alta Velocidad y Larga Distancia', name: 'S-730 (Alvia Híbrido)', weight: 354.0, maxWeight: 388.0 },

  { category: 'Cercanías y Media Distancia', name: 'S-446', weight: 166.6 },
  { category: 'Cercanías y Media Distancia', name: 'S-447', weight: 157.0 },
  { category: 'Cercanías y Media Distancia', name: 'S-450 (Dos Pisos)', weight: 350.8 },
  { category: 'Cercanías y Media Distancia', name: 'S-449 (TEMD)', weight: 171.2, maxWeight: 216.7 },
  { category: 'Cercanías y Media Distancia', name: 'Civia S-462', weight: 80.0 },
  { category: 'Cercanías y Media Distancia', name: 'Civia S-463', weight: 105.8 },
  { category: 'Cercanías y Media Distancia', name: 'Civia S-464', weight: 131.5 },
  { category: 'Cercanías y Media Distancia', name: 'Civia S-465', weight: 157.3 },
  { category: 'Cercanías y Media Distancia', name: 'S-599', weight: 157.0 },

  { category: 'Material Remolcado', name: 'Coches Serie 10000', weight: 44.0 },
  { category: 'Material Remolcado', name: 'Remolques Talgo S-112', weight: 14.0 },
  { category: 'Material Remolcado', name: 'Furgón CET S-730', weight: 46.6 },
  { category: 'Material Remolcado', name: 'Vagón Tolva Balasto T3', weight: 26.4, maxWeight: 46.0 },
  { category: 'Material Remolcado', name: 'Plataforma Auxiliar 1958', weight: 0 },
  { category: 'Material Remolcado', name: 'Plataformas MMC / MMC1', weight: 0 },
];

const RenfeTrainCard = ({ train, onAdd }: { train: any, onAdd: (weight: number, dest: string, name: string, qty: number) => void }) => {
  const [qty, setQty] = useState(1);
  const [useMax, setUseMax] = useState(false);
  const [dest, setDest] = useState(
    train.category === 'Locomotoras' ? 'Ttv' : 
    train.category === 'Material Remolcado' && train.name.includes('Vagón') ? 'Tm' : 
    'Tv'
  );
  const [customWeight, setCustomWeight] = useState(train.weight || 0);

  const currentWeight = train.weight === 0 ? customWeight : (useMax && train.maxWeight ? train.maxWeight : train.weight);

  return (
    <div className="border border-slate-200 rounded-lg p-3 bg-slate-50 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <span className="font-semibold text-sm text-slate-800">{train.name}</span>
        <span className="text-xs font-medium text-slate-500">
          {train.weight > 0 ? `${train.weight} t` : 'N/D'}
          {train.maxWeight && ` / Max: ${train.maxWeight} t`}
        </span>
      </div>
      
      <div className="flex items-center gap-2 mt-1">
        {train.weight === 0 ? (
          <input type="number" value={customWeight} onChange={e => setCustomWeight(Number(e.target.value))} className="w-20 text-xs p-1.5 border border-slate-300 rounded" placeholder="Peso (t)" />
        ) : train.maxWeight ? (
          <select value={useMax ? 'max' : 'tara'} onChange={e => setUseMax(e.target.value === 'max')} className="text-xs p-1.5 border border-slate-300 rounded bg-white">
            <option value="tara">Tara</option>
            <option value="max">Bruto</option>
          </select>
        ) : null}
        
        <input type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value))} className="w-16 text-xs p-1.5 border border-slate-300 rounded" placeholder="Cant." title="Cantidad de circulaciones diarias" />
        
        <select value={dest} onChange={e => setDest(e.target.value)} className="text-xs p-1.5 border border-slate-300 rounded bg-white flex-1">
          <option value="Tv">Tv</option>
          <option value="Ttv">Ttv</option>
          <option value="Tm">Tm</option>
          <option value="Ttm">Ttm</option>
        </select>
        
        <button 
          onClick={() => onAdd(currentWeight, dest, train.name, qty)}
          className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded hover:bg-indigo-700 transition-colors font-medium"
        >
          Añadir
        </button>
      </div>
    </div>
  );
};

export default function App() {
  // --- STATE ---
  const [tipoObra, setTipoObra] = useState<'nueva' | 'existente'>('nueva');
  const [velocidad, setVelocidad] = useState<number>(160);

  // 1. & 2. Plataforma y Capa de Forma (6)
  const [calidadExplanada, setCalidadExplanada] = useState<'QS0' | 'QS1' | 'QS2' | 'QS3'>('QS2');
  const [condicionesHidro, setCondicionesHidro] = useState<'buenas' | 'malas'>('buenas');
  const [plataformaObjetivo, setPlataformaObjetivo] = useState<'P1' | 'P2' | 'P3'>('P3');
  const [isTable1Open, setIsTable1Open] = useState(false);

  // 4. Tráfico
  const [Tv, setTv] = useState<number>(10000);
  const [Tm, setTm] = useState<number>(5000);
  const [Ttv, setTtv] = useState<number>(2000);
  const [Ttm, setTtm] = useState<number>(1000);
  const [Km, setKm] = useState<number>(1.15);
  const [vViajeros, setVViajeros] = useState<number>(160);
  const [vMercancias, setVMercancias] = useState<number>(100);

  // 5. Subbase
  const [tipoTraviesa, setTipoTraviesa] = useState<'madera' | 'hormigon'>('hormigon');
  const [longitudTraviesa, setLongitudTraviesa] = useState<number>(2.60);
  const [dificultadEjecucion, setDificultadEjecucion] = useState<'normal' | 'dificil'>('normal');
  const [cargaMaxEje, setCargaMaxEje] = useState<200 | 225 | 250>(225);
  const [geotextil, setGeotextil] = useState<boolean>(false);

  // 6. Helada
  const [evaluarHelada, setEvaluarHelada] = useState<boolean>(false);
  const [espesorProteccionHelada, setEspesorProteccionHelada] = useState<number>(0.6);

  // 7. Vías Existentes
  const [Te0, setTe0] = useState<number>(20000);
  const [I0, setI0] = useState<number>(0.1);

  // 8. Masa Óptima de Carril (Shajunianz)
  const [carrilT, setCarrilT] = useState<number>(10);
  const [carrilV, setCarrilV] = useState<number>(160);
  const [carrilP, setCarrilP] = useState<number>(22.5);
  const [carrilA, setCarrilA] = useState<number>(1.20);

  // 9. Traviesas y Fijaciones Adif
  const [traviesaMaterial, setTraviesaMaterial] = useState<'Hormigón' | 'Madera'>('Hormigón');
  const [traviesaAncho, setTraviesaAncho] = useState<'1.000 mm' | '1.435 mm' | '1.668 mm' | 'Mixto'>('1.435 mm');
  const [traviesaPerfil, setTraviesaPerfil] = useState<'45E3' | '54E1' | '60E1'>('60E1');
  const [traviesaCarga, setTraviesaCarga] = useState<number>(22.5);
  const [traviesaVelocidad, setTraviesaVelocidad] = useState<number>(160);

  // --- MODALS ---
  const [isRenfeModalOpen, setIsRenfeModalOpen] = useState(false);
  const [isSujecionesModalOpen, setIsSujecionesModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleAddTrain = (weight: number, dest: string, name: string, qty: number) => {
    const total = weight * qty;
    if (dest === 'Tv') setTv(prev => prev + total);
    if (dest === 'Ttv') setTtv(prev => prev + total);
    if (dest === 'Tm') setTm(prev => prev + total);
    if (dest === 'Ttm') setTtm(prev => prev + total);
    
    setToastMessage(`Añadido: ${qty}x ${name} (${total.toFixed(1)} t) a ${dest}`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // --- CALCULATIONS ---

  // 1. & 2. Capa de Forma
  let ef = 0;
  let materialCapaForma = '-';
  let alertaPlataforma = '';

  const cbrExplanadaMap = {
    QS0: '< 2',
    QS1: '2',
    QS2: '5',
    QS3: '17'
  };

  const cbrPlataformaMap = {
    P1: '2',
    P2: '5',
    P3: '17'
  };

  let notaTabla3 = '';
  if (calidadExplanada === 'QS1' && plataformaObjetivo === 'P1') {
    notaTabla3 = '(2) Aunque no sea necesario poner capa de forma, el terreno de la plataforma existente deberá tener una densidad seca ρd ≥ 95% PN en una profundidad mínima de 50 cm y un Ev2 ≥ 45 MN/m² en su superficie, con Ev2 / Ev1 ≤ 2,2.';
  } else if (calidadExplanada === 'QS2' && plataformaObjetivo === 'P2') {
    notaTabla3 = '(3) Idem (2), con Ev2 ≥ 60 MN/m².';
  } else if (calidadExplanada === 'QS3' && plataformaObjetivo === 'P3') {
    notaTabla3 = '(4) Idem (2), con densidad seca ρd ≥ 100% PN y Ev2 ≥ 80 MN/m².';
  }

  if (calidadExplanada === 'QS0') {
    alertaPlataforma = 'Suelo QS0 no es apto. Requiere saneo o estabilización previa.';
  } else {
    if (plataformaObjetivo === 'P3') {
      if (calidadExplanada === 'QS1') { ef = 0.50; materialCapaForma = 'QS3'; }
      else if (calidadExplanada === 'QS2') { ef = 0.35; materialCapaForma = 'QS3'; }
      else if (calidadExplanada === 'QS3') { ef = 0; materialCapaForma = '-'; }
    } else if (plataformaObjetivo === 'P2') {
      if (calidadExplanada === 'QS1') { ef = 0.35; materialCapaForma = 'QS3'; } // Simplificado a la opción más delgada
      else if (calidadExplanada === 'QS2') { ef = 0; materialCapaForma = '-'; }
      else if (calidadExplanada === 'QS3') { ef = 0; materialCapaForma = '-'; }
    } else if (plataformaObjetivo === 'P1') {
      ef = 0; materialCapaForma = '-';
    }
  }

  // 3. Balasto
  const eb = velocidad < 120 ? 0.25 : 0.30;

  // 4. Tráfico
  const getSv = (v: number) => {
    if (v <= 60) return 1.00;
    if (v <= 80) return 1.05;
    if (v <= 100) return 1.15;
    if (v <= 130) return 1.25;
    if (v <= 160) return 1.35;
    if (v <= 200) return 1.40;
    if (v <= 250) return 1.45;
    return 1.50;
  };
  const getSm = (v: number) => {
    if (v <= 60) return 1.00;
    if (v <= 80) return 1.05;
    if (v <= 100) return 1.15;
    return 1.25;
  };

  const Sv = getSv(vViajeros);
  const Sm = getSm(vMercancias);
  const Te = Sv * (Tv + 1.4 * Ttv) + Sm * (Km * Tm + 1.4 * Ttm);

  let grupoTrafico = 6;
  if (Te > 130000) grupoTrafico = 1;
  else if (Te > 80000) grupoTrafico = 2;
  else if (Te > 40000) grupoTrafico = 3;
  else if (Te > 20000) grupoTrafico = 4;
  else if (Te > 5000) grupoTrafico = 5;

  // 5. Subbase
  const E_val = plataformaObjetivo === 'P1' ? 0.70 : (plataformaObjetivo === 'P2' ? 0.55 : 0.45);
  const a_val = grupoTrafico <= 4 ? 0 : -0.10;
  let b_val = 0;
  if (tipoTraviesa === 'hormigon') {
    b_val = (2.5 - longitudTraviesa) / 2;
  }
  const c_val = dificultadEjecucion === 'normal' ? 0 : -0.10;
  let d_val = 0;
  if (cargaMaxEje <= 200) d_val = 0;
  else if (cargaMaxEje <= 225) d_val = 0.05;
  else d_val = 0.12;
  
  // Geotextil no añade espesor numérico a la fórmula, solo es un requisito
  // Se incluye a no ser que la capa de forma sea QS3
  const f_val = 0; 
  
  // Update geotextil state based on materialCapaForma
  useEffect(() => {
    if (materialCapaForma === 'QS3') {
      setGeotextil(false);
    } else {
      setGeotextil(true);
    }
  }, [materialCapaForma]);

  let esb_calc = E_val + a_val + b_val + c_val + d_val + f_val - eb;
  let esb = Math.max(esb_calc, 0.15);

  // 6. Helada
  let alertaHelada = '';
  if (evaluarHelada) {
    const espesorTotal = eb + esb;
    if (espesorTotal < espesorProteccionHelada) {
      alertaHelada = `El espesor total (${(espesorTotal * 100).toFixed(0)} cm) es menor que el de protección (${(espesorProteccionHelada * 100).toFixed(0)} cm). Se requiere aumentar la subbase o usar material insensible.`;
      esb = Math.max(esb, espesorProteccionHelada - eb);
    }
  }

  // 7. Vías Existentes
  let I1 = (Te * 365) / 100000000;
  if (I1 < 0.05) I1 = 0.05;
  const lambda = Math.pow((Te0 * I1) / (Te * I0), 0.2);

  // 8. Masa Óptima de Carril
  const q_calc = carrilA * (1 + Math.pow(carrilT, 0.25)) * Math.pow(1 + 0.012 * carrilV, 2 / 3) * Math.pow(carrilP, 2 / 3);
  const standardRails = [30, 39, 40, 40.5, 42.5, 45, 54, 60];
  const suggestedRail = standardRails.find(r => r >= q_calc) || 60;

  // 9. Traviesas y Fijaciones Adif
  const showTraviesaWarning = traviesaMaterial === 'Hormigón' && traviesaPerfil === '54E1' && traviesaCarga >= 25;
  const compatibleTraviesas = TRAVIESAS.filter(t => {
    if (t.material !== traviesaMaterial) return false;
    if (!t.anchos.includes(traviesaAncho)) return false;
    if (!t.perfiles.includes(traviesaPerfil)) return false;
    return t.cargaVelocidad.some(cv => traviesaCarga <= cv.carga && traviesaVelocidad <= cv.vel);
  });

  let traviesaSuggestions: string[] = [];
  if (compatibleTraviesas.length === 0) {
    const otherMaterial = TRAVIESAS.filter(t => 
      t.material !== traviesaMaterial &&
      t.anchos.includes(traviesaAncho) &&
      t.perfiles.includes(traviesaPerfil) &&
      t.cargaVelocidad.some(cv => traviesaCarga <= cv.carga && traviesaVelocidad <= cv.vel)
    );
    if (otherMaterial.length > 0) {
      traviesaSuggestions.push(`Cambiar el material a ${otherMaterial[0].material}`);
    }

    const otherAncho = TRAVIESAS.filter(t => 
      t.material === traviesaMaterial &&
      !t.anchos.includes(traviesaAncho) &&
      t.perfiles.includes(traviesaPerfil) &&
      t.cargaVelocidad.some(cv => traviesaCarga <= cv.carga && traviesaVelocidad <= cv.vel)
    );
    if (otherAncho.length > 0) {
      const anchos = Array.from(new Set(otherAncho.flatMap(t => t.anchos))).join(' o ');
      traviesaSuggestions.push(`Cambiar el tipo de ancho a ${anchos}`);
    }

    const otherPerfil = TRAVIESAS.filter(t => 
      t.material === traviesaMaterial &&
      t.anchos.includes(traviesaAncho) &&
      !t.perfiles.includes(traviesaPerfil) &&
      t.cargaVelocidad.some(cv => traviesaCarga <= cv.carga && traviesaVelocidad <= cv.vel)
    );
    if (otherPerfil.length > 0) {
      const perfiles = Array.from(new Set(otherPerfil.flatMap(t => t.perfiles))).join(' o ');
      traviesaSuggestions.push(`Cambiar el perfil del carril a ${perfiles}`);
    }

    const otherCargaVel = TRAVIESAS.filter(t => 
      t.material === traviesaMaterial &&
      t.anchos.includes(traviesaAncho) &&
      t.perfiles.includes(traviesaPerfil) &&
      !t.cargaVelocidad.some(cv => traviesaCarga <= cv.carga && traviesaVelocidad <= cv.vel)
    );
    if (otherCargaVel.length > 0) {
      const validCombos = otherCargaVel.flatMap(t => t.cargaVelocidad).map(cv => `${cv.carga}t a ${cv.vel}km/h`);
      const uniqueCombos = Array.from(new Set(validCombos)).join(' o ');
      traviesaSuggestions.push(`Ajustar la carga y velocidad a los límites permitidos: ${uniqueCombos}`);
    }
  }

  // --- UI COMPONENTS ---

  const SectionHeader = ({ title, icon: Icon, id, action }: { title: string, icon: any, id: string, action?: React.ReactNode }) => (
    <div id={id} className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200 pt-8 mt-4 first:pt-0 first:mt-0">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-indigo-100 text-indigo-700 rounded-lg">
          <Icon size={24} />
        </div>
        <h2 className="text-2xl font-semibold text-slate-800 tracking-tight">{title}</h2>
      </div>
      {action && <div>{action}</div>}
    </div>
  );

  const ResultBox = ({ label, value, unit, highlight = false }: { label: string, value: string | number, unit?: string, highlight?: boolean }) => (
    <div className={cn(
      "p-4 rounded-xl border flex flex-col justify-center",
      highlight ? "bg-indigo-50 border-indigo-200" : "bg-slate-50 border-slate-200"
    )}>
      <span className="text-sm font-medium text-slate-500 mb-1">{label}</span>
      <div className="flex items-baseline gap-1">
        <span className={cn("text-3xl font-bold tracking-tight", highlight ? "text-indigo-700" : "text-slate-900")}>
          {value}
        </span>
        {unit && <span className="text-sm font-medium text-slate-500">{unit}</span>}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <Train size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Diseño de Sección de Vía</h1>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">FOM/1631/2015</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => window.print()} className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors">
              <Printer size={16} /> Imprimir a PDF
            </button>
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setTipoObra('nueva')}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-colors", tipoObra === 'nueva' ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900")}
              >
                Obra Nueva
              </button>
              <button
                onClick={() => setTipoObra('existente')}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-colors", tipoObra === 'existente' ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900")}
              >
                Vía Existente
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8 items-start">
        
        {/* Sidebar Navigation */}
        <aside className="w-64 shrink-0 hidden lg:block sticky top-24">
          <nav className="space-y-1">
            <a href="#plataforma" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-700 hover:bg-slate-200 hover:text-slate-900">
              <Layers size={18} /> Plataforma y Forma
            </a>
            <a href="#trafico" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-700 hover:bg-slate-200 hover:text-slate-900">
              <Activity size={18} /> Tráfico y Grupo
            </a>
            <a href="#subbase" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-700 hover:bg-slate-200 hover:text-slate-900">
              <Calculator size={18} /> Balasto y Subbase
            </a>
            <a href="#helada" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-700 hover:bg-slate-200 hover:text-slate-900">
              <ThermometerSnowflake size={18} /> Helada
            </a>
            {tipoObra === 'existente' && (
              <a href="#existente" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-700 hover:bg-slate-200 hover:text-slate-900">
                <Settings2 size={18} /> Vías Existentes
              </a>
            )}
            <a href="#carril" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-700 hover:bg-slate-200 hover:text-slate-900">
              <Ruler size={18} /> Masa Óptima de Carril
            </a>
            <a href="#traviesas" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-700 hover:bg-slate-200 hover:text-slate-900">
              <GripHorizontal size={18} /> Traviesas y Fijaciones
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 space-y-8 pb-32">
          
          {/* IMAGEN SECCIÓN TRANSVERSAL */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 self-start">Sección Transversal Ferroviaria</h2>
            <img 
              src="public/fom1631_section.png" 
              alt="Sección transversal ferroviaria" 
              className="max-w-full h-auto rounded-lg border border-slate-200"
              referrerPolicy="no-referrer"
            />

          </section>

          {/* PLATAFORMA */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <SectionHeader id="plataforma" title="1 & 2. Plataforma y Capa de Forma (6) (Tabla 3)" icon={Layers} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-medium text-slate-700">Calidad de la Explanada</label>
                    <button onClick={() => setIsTable1Open(true)} className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 text-xs font-medium">
                      <Info size={14} /> Ver Tabla 1
                    </button>
                  </div>
                  <select value={calidadExplanada} onChange={(e) => setCalidadExplanada(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                    <option value="QS0">QS0 (Inadecuado)</option>
                    <option value="QS1">QS1 (Malo)</option>
                    <option value="QS2">QS2 (Medio)</option>
                    <option value="QS3">QS3 (Bueno)</option>
                  </select>
                  <div className="mt-1 text-xs text-slate-500">
                    CBR (min): <span className="font-semibold text-slate-700">{cbrExplanadaMap[calidadExplanada]}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Condiciones Hidrogeológicas</label>
                  <select value={condicionesHidro} onChange={(e) => setCondicionesHidro(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                    <option value="buenas">Buenas</option>
                    <option value="malas">Malas</option>
                  </select>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Plataforma Objetivo</label>
                  <select value={plataformaObjetivo} onChange={(e) => setPlataformaObjetivo(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                    <option value="P1">P1 (Baja)</option>
                    <option value="P2">P2 (Media)</option>
                    <option value="P3">P3 (Alta - Recomendada Obra Nueva)</option>
                  </select>
                  <div className="mt-1 text-xs text-slate-500">
                    CBR (min): <span className="font-semibold text-slate-700">{cbrPlataformaMap[plataformaObjetivo]}</span>
                  </div>
                </div>
              </div>
            </div>

            {alertaPlataforma && (
              <div className="mb-6 p-4 bg-red-50 text-red-800 rounded-xl flex items-start gap-3 border border-red-200">
                <AlertTriangle className="shrink-0 mt-0.5" size={20} />
                <p className="text-sm font-medium">{alertaPlataforma}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ResultBox label="Espesor Capa de Forma (ef)" value={ef > 0 ? ef.toFixed(2) : '0'} unit="m" highlight />
              <ResultBox label="Material Capa de Forma" value={materialCapaForma} highlight />
              {notaTabla3 && (
                <div className="col-span-1 sm:col-span-2 mt-2 p-4 bg-indigo-50 text-indigo-800 rounded-xl flex items-start gap-3 border border-indigo-200">
                  <Info className="shrink-0 mt-0.5" size={20} />
                  <p className="text-sm font-medium">{notaTabla3}</p>
                </div>
              )}
            </div>
          </section>

          {/* TRÁFICO */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <SectionHeader 
              id="trafico" 
              title="4. Tráfico y Grupo de Línea" 
              icon={Activity} 
              action={
                <button onClick={() => setIsRenfeModalOpen(true)} className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-md font-medium hover:bg-indigo-200 transition-colors flex items-center gap-2">
                  <Train size={16} /> Base Material Renfe
                </button>
              }
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="space-y-5">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Viajeros</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tonelaje Remolcados (Tv) [t/día]</label>
                  <input type="number" value={Tv} onChange={(e) => setTv(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tonelaje Tracción (Ttv) [t/día]</label>
                  <input type="number" value={Ttv} onChange={(e) => setTtv(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Velocidad Máx. Viajeros [km/h]</label>
                  <input type="number" value={vViajeros} onChange={(e) => { setVViajeros(Number(e.target.value)); setVelocidad(Math.max(Number(e.target.value), vMercancias)); }} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
              </div>

              <div className="space-y-5">
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Mercancías</h3>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tonelaje Remolcados (Tm) [t/día]</label>
                  <input type="number" value={Tm} onChange={(e) => setTm(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tonelaje Tracción (Ttm) [t/día]</label>
                  <input type="number" value={Ttm} onChange={(e) => setTtm(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Vel. Máx. [km/h]</label>
                    <input type="number" value={vMercancias} onChange={(e) => { setVMercancias(Number(e.target.value)); setVelocidad(Math.max(vViajeros, Number(e.target.value))); }} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Factor Km</label>
                    <select value={Km} onChange={(e) => setKm(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                      <option value={1.15}>1.15 (Normal)</option>
                      <option value={1.30}>1.30 (Pesado)</option>
                      <option value={1.45}>1.45 (Muy Pesado)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ResultBox label="Tráfico medio diario Equivalente (Te)" value={Math.round(Te).toLocaleString()} unit="t/día" />
              <ResultBox label="Grupo de Tráfico" value={grupoTrafico} highlight />
            </div>
          </section>

          {/* SUBBASE */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <SectionHeader id="subbase" title="3 & 5. Balasto y Subbase" icon={Calculator} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Traviesa</label>
                  <select value={tipoTraviesa} onChange={(e) => setTipoTraviesa(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                    <option value="hormigon">Hormigón</option>
                    <option value="madera">Madera</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Longitud de Traviesa [m]</label>
                  <input type="number" step="0.1" value={longitudTraviesa} onChange={(e) => setLongitudTraviesa(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input type="checkbox" id="geotextil" checked={geotextil} onChange={(e) => setGeotextil(e.target.checked)} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                  <label htmlFor="geotextil" className="text-sm font-medium text-slate-700">Incluir Geotextil</label>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Dificultad de Ejecución</label>
                  <select value={dificultadEjecucion} onChange={(e) => setDificultadEjecucion(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                    <option value="normal">Normal</option>
                    <option value="dificil">Difícil (Vías existentes)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Carga Máxima por Eje [kN]</label>
                  <select value={cargaMaxEje} onChange={(e) => setCargaMaxEje(Number(e.target.value) as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                    <option value={200}>≤ 200 kN</option>
                    <option value={225}>≤ 225 kN</option>
                    <option value={250}>≤ 250 kN</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ResultBox label="Espesor Balasto (eb) (7)" value={eb.toFixed(2)} unit="m" />
              <div className="p-4 rounded-xl border flex flex-col justify-center bg-indigo-50 border-indigo-200">
                <span className="text-sm font-medium text-slate-500 mb-1">Espesor Subbase (esb) (Tabla 5)</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-tight text-indigo-700">
                    {esb.toFixed(2)}
                  </span>
                  <span className="text-sm font-medium text-slate-500">m</span>
                </div>
                <div className="mt-2 text-xs text-indigo-800/70 font-medium">
                  Fórmula: E + a + b + c + d + f - eb = {esb_calc.toFixed(2)} m
                  {esb_calc < 0.15 && (
                    <span className="block mt-1 text-indigo-600 font-bold">
                      * Ajustado al mínimo constructivo de 0.15 m
                    </span>
                  )}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">En cualquier caso, el espesor de la capa de subbase será siempre mayor o igual a 15 cm, por exigencias de puesta en obra.</p>
          </section>

          {/* HELADA */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <SectionHeader id="helada" title="6. Sensibilidad a la Helada" icon={ThermometerSnowflake} />
            
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <input type="checkbox" id="evaluarHelada" checked={evaluarHelada} onChange={(e) => setEvaluarHelada(e.target.checked)} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                <label htmlFor="evaluarHelada" className="text-sm font-medium text-slate-700">Evaluar protección frente a helada</label>
              </div>
              
              {evaluarHelada && (
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Espesor de protección requerido (h) [m]</label>
                    <p className="text-xs text-slate-500 mb-2">Obtenido del Anejo 4 (Índice de helada vs Temp. media)</p>
                    <input type="number" step="0.05" value={espesorProteccionHelada} onChange={(e) => setEspesorProteccionHelada(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                  </div>
                  
                  {alertaHelada ? (
                    <div className="p-4 bg-amber-50 text-amber-800 rounded-xl flex items-start gap-3 border border-amber-200">
                      <AlertTriangle className="shrink-0 mt-0.5" size={20} />
                      <p className="text-sm font-medium">{alertaHelada}</p>
                    </div>
                  ) : (
                    <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl flex items-start gap-3 border border-emerald-200">
                      <CheckCircle className="shrink-0 mt-0.5" size={20} />
                      <p className="text-sm font-medium">El espesor actual de balasto + subbase es suficiente frente a la helada.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* VÍAS EXISTENTES */}
          {tipoObra === 'existente' && (
            <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
              <SectionHeader id="existente" title="7. Análisis Vía Existente" icon={Settings2} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tráfico Actual (Te0) [t/día]</label>
                  <input type="number" value={Te0} onChange={(e) => setTe0(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Intervenciones Actuales (I0) [anuales]</label>
                  <input type="number" step="0.01" value={I0} onChange={(e) => setI0(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <ResultBox label="Intervenciones Proyectadas (I1)" value={I1.toFixed(3)} />
                <ResultBox label="Parámetro λ (Ley de Dormon)" value={lambda.toFixed(3)} highlight={lambda < 1} />
              </div>

              {lambda < 1 ? (
                <div className="p-4 bg-amber-50 text-amber-800 rounded-xl flex items-start gap-3 border border-amber-200">
                  <AlertTriangle className="shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-bold mb-1">λ &lt; 1: Se requiere mejorar la estructura de soporte.</p>
                    <p className="text-sm">Se debe calcular el espesor de subbalasto adicional usando las curvas de tensiones máximas (Figura 3) o mejorar el armamento de vía.</p>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl flex items-start gap-3 border border-emerald-200">
                  <CheckCircle className="shrink-0 mt-0.5" size={20} />
                  <p className="text-sm font-medium">λ ≥ 1: No es necesario mejorar la estructura de soporte actual.</p>
                </div>
              )}
            </section>
          )}

          {/* MASA ÓPTIMA DE CARRIL */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <SectionHeader id="carril" title="8. Masa Óptima de Carril (Fórmula de Shajunianz)" icon={Ruler} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tráfico anual (T) [Millones t brutas]</label>
                  <p className="text-xs text-slate-500 mb-2">Tráfico total soportado por la línea en un año.</p>
                  <input type="number" min="0" step="0.1" value={carrilT} onChange={(e) => setCarrilT(Math.max(0, Number(e.target.value)))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Velocidad máxima (V) [km/h]</label>
                  <p className="text-xs text-slate-500 mb-2">Velocidad máxima de circulación de los trenes.</p>
                  <input type="number" min="0" step="1" value={carrilV} onChange={(e) => setCarrilV(Math.max(0, Number(e.target.value)))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Carga máxima por eje (P) [t]</label>
                  <p className="text-xs text-slate-500 mb-2">Carga máxima transmitida por un eje a la vía.</p>
                  <input type="number" min="0" step="0.1" value={carrilP} onChange={(e) => setCarrilP(Math.max(0, Number(e.target.value)))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Vehículo (a)</label>
                  <p className="text-xs text-slate-500 mb-2">Parámetro dependiente del tipo de vehículo predominante.</p>
                  <select value={carrilA} onChange={(e) => setCarrilA(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                    <option value={1.20}>Vagones (a = 1.20)</option>
                    <option value={1.13}>Locomotoras (a = 1.13)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ResultBox label="Masa Óptima Calculada (q)" value={q_calc.toFixed(2)} unit="kg/m" />
              <div className="p-4 rounded-xl border flex flex-col justify-center bg-indigo-50 border-indigo-200">
                <span className="text-sm font-medium text-slate-500 mb-1">Carril Estándar Sugerido</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-tight text-indigo-700">
                    {suggestedRail > 60 ? '> 60' : suggestedRail}
                  </span>
                  <span className="text-sm font-medium text-slate-500">kg/m</span>
                </div>
                <div className="mt-2 text-xs text-indigo-800/70 font-medium">
                  Según norma NAV 3-0-0.0
                </div>
              </div>
            </div>
          </section>

          {/* TRAVIESAS Y FIJACIONES ADIF */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <SectionHeader 
              id="traviesas" 
              title="9. Selección de Traviesas y Fijaciones Adif" 
              icon={GripHorizontal} 
              action={
                <button onClick={() => setIsSujecionesModalOpen(true)} className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-md font-medium hover:bg-indigo-200 transition-colors flex items-center gap-2">
                  <Info size={16} /> Glosario de Sujeciones
                </button>
              }
            />
            
            <div className="mb-6 p-4 bg-slate-50 text-slate-600 rounded-xl border border-slate-200 text-sm">
              <Info className="inline-block mr-2 -mt-0.5" size={16} />
              Se está aplicando la tabla 2 de <strong>ET 03.360.571.8</strong> para traviesas de hormigón y <strong>ET 03.360.540.3</strong> para traviesas de madera.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Material</label>
                <select value={traviesaMaterial} onChange={(e) => setTraviesaMaterial(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                  <option value="Hormigón">Hormigón</option>
                  <option value="Madera">Madera</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Ancho</label>
                <select value={traviesaAncho} onChange={(e) => setTraviesaAncho(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                  <option value="1.000 mm">1.000 mm (Métrico)</option>
                  <option value="1.435 mm">1.435 mm (Estándar)</option>
                  <option value="1.668 mm">1.668 mm (Ibérico)</option>
                  <option value="Mixto">Mixto</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Perfil del Carril</label>
                <select value={traviesaPerfil} onChange={(e) => setTraviesaPerfil(e.target.value as any)} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white">
                  <option value="45E3">45E3</option>
                  <option value="54E1">54E1</option>
                  <option value="60E1">60E1</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Carga por eje [t]</label>
                <input type="number" min="0" step="0.5" value={traviesaCarga} onChange={(e) => setTraviesaCarga(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Velocidad [km/h]</label>
                <input type="number" min="0" step="1" value={traviesaVelocidad} onChange={(e) => setTraviesaVelocidad(Number(e.target.value))} className="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border bg-white" />
              </div>
            </div>

            {showTraviesaWarning && (
              <div className="mb-6 p-4 bg-amber-50 text-amber-800 rounded-xl flex items-start gap-3 border border-amber-200">
                <AlertTriangle className="shrink-0 mt-0.5" size={20} />
                <p className="text-sm font-medium">Atención: Para traviesas de hormigón con perfil 54E1 y carga de 25t, la velocidad está limitada a 150 km/h.</p>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">Resultados Compatibles</h3>
              {compatibleTraviesas.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {compatibleTraviesas.map((t, i) => (
                    <div key={i} className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                      <div className="font-bold text-indigo-700 text-lg mb-1">{t.modelo}</div>
                      <div className="text-sm text-slate-600 space-y-1">
                        <p><span className="font-medium text-slate-800">Ancho validado:</span> {t.anchos.join(' / ')}</p>
                        <p><span className="font-medium text-slate-800">Sujeciones compatibles:</span> {t.sujeciones.join(', ')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 border border-slate-200 border-dashed rounded-xl bg-slate-50 text-center text-slate-500">
                  <p className="mb-4">No se encontraron traviesas compatibles con los criterios seleccionados.</p>
                  {traviesaSuggestions.length > 0 && (
                    <div className="text-left bg-white p-4 rounded-lg border border-slate-200 inline-block">
                      <p className="font-semibold text-slate-700 mb-2 flex items-center gap-2">
                        <Info size={16} className="text-indigo-600" /> Sugerencias de cambio:
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
                        {traviesaSuggestions.map((sug, idx) => (
                          <li key={idx}>{sug}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

        </div>
      </main>

      {/* Modal Renfe */}
      {isRenfeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col relative">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-900">Base de Material Móvil Renfe</h3>
              <button onClick={() => setIsRenfeModalOpen(false)} className="text-slate-500 hover:text-slate-700 font-medium text-sm">Cerrar</button>
            </div>
            
            {toastMessage && (
              <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg z-10 flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
                <CheckCircle size={16} /> {toastMessage}
              </div>
            )}

            <div className="p-4 overflow-y-auto">
              <p className="text-sm text-slate-600 mb-6">Selecciona el material móvil y añádelo a los tonelajes diarios. Si el peso es 0 (N/D), deberás introducirlo manualmente.</p>
              
              {['Locomotoras', 'Alta Velocidad y Larga Distancia', 'Cercanías y Media Distancia', 'Material Remolcado'].map(cat => (
                <div key={cat} className="mb-8">
                  <h4 className="font-bold text-slate-800 mb-4 border-b pb-2">{cat}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {RENFE_DATA.filter(t => t.category === cat).map(train => (
                      <RenfeTrainCard 
                        key={train.name} 
                        train={train} 
                        onAdd={handleAddTrain} 
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Tabla 1 */}
      {isTable1Open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] flex flex-col">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-slate-900">Tabla 1: Clases de calidad de suelos</h3>
              <button onClick={() => setIsTable1Open(false)} className="text-slate-500 hover:text-slate-700 font-medium text-sm">Cerrar</button>
            </div>
            <div className="p-4 overflow-y-auto space-y-6">
              <div>
                <h4 className="font-bold text-slate-800 mb-2">QS0</h4>
                <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                  <li>0.1. Suelos con alto contenido de materia orgánica.</li>
                  <li>0.2. Suelos blandos, con contenidos de más del 15 % de finos, con alto contenido de humedad, inapropiados para compactar.</li>
                  <li>0.3. Suelos tixotrópicos (p.e.: arcillas de gran susceptibilidad).</li>
                  <li>0.4. Suelos conteniendo material soluble (p.e.: rocas salinas o yeso).</li>
                  <li>0.5. Terreno contaminado (p.e.: residuos industriales).</li>
                  <li>0.6. Suelos con un contenido medio de materia orgánica.</li>
                  <li>0.7. Suelos de alta plasticidad, con más del 15% de finos, suelos colapsables o suelos expansivos.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-2">QS1</h4>
                <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                  <li>1.1. Suelos conteniendo más del 40 % de finos (excepto los suelos clasificados como 0.2 o 0.7).</li>
                  <li>1.2. Rocas muy susceptibles a la meteorización (Cretas con ρd &lt; 1,7 t/m³ y alta friabilidad, Margas, Esquistos meteorizados).</li>
                  <li>1.3. Suelos conteniendo entre el 15 y el 40 % de finos (excepto los clasificados como 0.2 o 0.7).</li>
                  <li>1.4. Rocas moderadamente susceptibles a la meteorización (Cretas con ρd &lt; 1,7 t/m³ y baja friabilidad, Esquistos no meteorizados).</li>
                  <li>1.5. Rocas blandas (Con Microdeval húmedo &gt; 40 y Los Ángeles &gt; 40).</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-2">QS2</h4>
                <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                  <li>2.1. Suelos conteniendo entre el 5 y el 15 % de finos, excepto los suelos colapsables.</li>
                  <li>2.2. Suelos uniformes (CU ≤ 6), conteniendo menos del 5 % de finos, excepto los suelos colapsables.</li>
                  <li>2.3. Rocas moderadamente duras (Con 25 &lt; MDH ≤ 40 y 30 &lt; LA ≤ 40).</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-2">QS3</h4>
                <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                  <li>3.1. Suelos bien graduados, conteniendo menos del 5 % de finos.</li>
                  <li>3.2. Rocas duras (Con MDH ≤ 25 y LA ≤ 30).</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Sujeciones */}
      {isSujecionesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col relative">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Info className="text-indigo-600" /> Glosario de Sistemas de Sujeción
              </h3>
              <button onClick={() => setIsSujecionesModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-8">
              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">1. Sujeciones para Traviesas de Hormigón</h4>
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">VO</span>
                    <p className="text-sm text-slate-600 mt-1">Sistema característico de modelos antiguos (como MR-93 y PR-90), <strong>descatalogado</strong> para nueva fabricación. Se compone de una espiga roscada Sdü 21, tirafondo nº 9 con arandela prisionera, placa de asiento PAS, clip SKL-1 y placa acodada.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">VM</span>
                    <p className="text-sm text-slate-600 mt-1">Empleada inicialmente en modelos como MR-00 y PR-01, <strong>descatalogada</strong> para fabricaciones nuevas. Sus componentes incluyen una vaina V-2, tornillo T-2, placa de asiento PAE, clip SKL-1 y placa acodada ligera A-2.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">VE</span>
                    <p className="text-sm text-slate-600 mt-1">Variante de la sujeción VM, instalada <strong>con carácter general en traviesas de nueva fabricación</strong>. Ofrece una función extraíble, sustituyendo la vaina y el tornillo por una vaina VAE y un tirafondo AV-1, manteniendo prestaciones mecánicas equivalentes a la VM.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">VA</span>
                    <p className="text-sm text-slate-600 mt-1">Variante del sistema VE que se utiliza de forma ocasional cuando se requiere una mayor rigidez vertical o un mejor reparto de esfuerzos mediante el uso de una placa de asiento modelo PAS (de superficie lisa).</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">V60</span>
                    <p className="text-sm text-slate-600 mt-1">Sujeción de baja rigidez, diseñada originalmente para desvíos y transiciones de vía. Posee una placa de asiento con una rigidez estática nominal de unos 60 kN/mm y habitualmente utiliza un clip SKL-14.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">V80</span>
                    <p className="text-sm text-slate-600 mt-1">Sistema análogo al V60, con la diferencia de que su placa de asiento tiene una rigidez estática nominal de unos 80 kN/mm.</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">2. Sujeciones para Traviesas de Madera</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">V3</span>
                    <p className="text-sm text-slate-600 mt-1">Sistema de sujeción que utiliza el clip SKL-3 (también conocido como conjunto SKL-3).</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">V12</span>
                    <p className="text-sm text-slate-600 mt-1">Sistema de sujeción que utiliza el clip SKL-12.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <span className="font-bold text-indigo-700 text-lg">KD</span>
                    <p className="text-sm text-slate-600 mt-1">Sistema de sujeción válido y estándar para todos los anchos de vía en los que se emplean traviesas de madera.</p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <h4 className="font-bold text-indigo-800 mb-2 flex items-center gap-2"><Info size={18} /> Notas Adicionales</h4>
                <ul className="list-disc pl-5 text-sm text-indigo-900/80 space-y-1">
                  <li><strong>Compatibilidad:</strong> La denominación final del conjunto suele unir el modelo de la traviesa con la sujeción (ej. PR-VE o AI-VM) para asegurar una relación biunívoca.</li>
                  <li><strong>Restricción de velocidad:</strong> En traviesas de hormigón, si se utiliza un perfil de carril 54E1 con cargas de 25 t/eje, la velocidad máxima de circulación se limita a 150 km/h.</li>
                  <li><strong>Limitación de VO y VM:</strong> Aunque aparecen en las tablas de condiciones de uso porque están instaladas en muchas vías existentes, no deben emplearse en ninguna traviesa fabricada después de la vigencia de la actual normativa.</li>
                </ul>
              </div>
            </div>
            <div className="p-4 border-t border-slate-200 bg-slate-50 rounded-b-xl flex justify-end">
              <button onClick={() => setIsSujecionesModalOpen(false)} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 font-medium transition-colors">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
