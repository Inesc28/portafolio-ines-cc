import { useState, useEffect, useCallback } from "react";
import { Play, Pause, RotateCcw, Settings, Activity } from "lucide-react";

interface ProcessState {
  phase:
    | "inactivo"
    | "pesando_a"
    | "transfiriendo_a"
    | "pesando_b"
    | "transfiriendo_b"
    | "mezclando"
    | "vaciando"
    | "completo";
  valves: {
    va: boolean;
    vb: boolean;
    vc: boolean;
    vm: boolean;
  };
  sensors: {
    a: number; // Sensor de peso A
    b: number; // Sensor de peso B
    c: number; // Peso del recipiente C
    m: number; // Nivel del mezclador
    f: boolean; // Sensor de vacío final
  };
  motor: boolean;
  isRunning: boolean;
  targetWeightA: number;
  targetWeightB: number;
  mixingTimer: number;
}

const MixingProcess = () => {
  const [state, setState] = useState<ProcessState>({
    phase: "inactivo",
    valves: { va: false, vb: false, vc: false, vm: false },
    sensors: { a: 100, b: 100, c: 0, m: 0, f: true },
    motor: false,
    isRunning: false,
    targetWeightA: 50,
    targetWeightB: 30,
    mixingTimer: 0,
  });

  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const resetProcess = useCallback(() => {
    setState({
      phase: "inactivo",
      valves: { va: false, vb: false, vc: false, vm: false },
      sensors: { a: 100, b: 100, c: 0, m: 0, f: true },
      motor: false,
      isRunning: false,
      targetWeightA: 50,
      targetWeightB: 30,
      mixingTimer: 0,
    });
    setProgress(0);
  }, []);

  const startProcess = useCallback(() => {
    // Condiciones iniciales: C y M vacíos (como especifica el documento)
    if (state.sensors.c === 0 && state.sensors.m === 0 && state.sensors.f) {
      setState((prev) => ({ ...prev, isRunning: true, phase: "pesando_a" }));
    }
  }, [state.sensors.c, state.sensors.m, state.sensors.f]);

  const pauseProcess = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: false }));
  }, []);

  useEffect(() => {
    if (!state.isRunning) return;

    const interval = setInterval(() => {
      setState((prev) => {
        const newState = { ...prev };

        switch (prev.phase) {
          case "pesando_a":
            if (!prev.valves.va) {
              newState.valves.va = true;
            }
            if (prev.sensors.c < prev.targetWeightA) {
              newState.sensors.c = Math.min(
                prev.sensors.c + 2,
                prev.targetWeightA
              );
              newState.sensors.a = Math.max(
                prev.sensors.a - 2,
                100 - prev.targetWeightA
              );
            } else {
              newState.valves.va = false;
              newState.phase = "transfiriendo_a";
            }
            break;

          case "transfiriendo_a":
            if (!prev.valves.vc) {
              newState.valves.vc = true;
            }
            if (prev.sensors.c > 0) {
              newState.sensors.c = Math.max(prev.sensors.c - 3, 0);
              newState.sensors.m = Math.min(
                prev.sensors.m + 3,
                prev.targetWeightA
              );
            } else {
              newState.valves.vc = false;
              newState.phase = "pesando_b";
            }
            break;

          case "pesando_b":
            if (!prev.valves.vb) {
              newState.valves.vb = true;
            }
            if (prev.sensors.c < prev.targetWeightB) {
              newState.sensors.c = Math.min(
                prev.sensors.c + 2,
                prev.targetWeightB
              );
              newState.sensors.b = Math.max(
                prev.sensors.b - 2,
                100 - prev.targetWeightB
              );
            } else {
              newState.valves.vb = false;
              newState.phase = "transfiriendo_b";
            }
            break;

          case "transfiriendo_b":
            if (!prev.valves.vc) {
              newState.valves.vc = true;
            }
            if (prev.sensors.c > 0) {
              newState.sensors.c = Math.max(prev.sensors.c - 3, 0);
              newState.sensors.m = Math.min(
                prev.sensors.m + 3,
                prev.targetWeightA + prev.targetWeightB
              );
            } else {
              newState.valves.vc = false;
              newState.phase = "mezclando";
            }
            break;

          case "mezclando":
            if (!prev.motor) {
              newState.motor = true;
            }
            // Simular tiempo de mezclado
            if (prev.sensors.m >= prev.targetWeightA + prev.targetWeightB) {
              setTimeout(() => {
                setState((curr) => ({ ...curr, phase: "vaciando" }));
              }, 3000);
            }
            break;

          case "vaciando":
            newState.motor = false;
            if (!prev.valves.vm) {
              newState.valves.vm = true;
            }
            if (prev.sensors.m > 0) {
              newState.sensors.m = Math.max(prev.sensors.m - 4, 0);
            } else {
              newState.valves.vm = false;
              newState.phase = "completo";
              newState.isRunning = false;
              newState.sensors.f = true;
            }
            break;
        }

        return newState;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [state.isRunning, state.phase]);

  useEffect(() => {
    const phases = [
      "inactivo",
      "pesando_a",
      "transfiriendo_a",
      "pesando_b",
      "transfiriendo_b",
      "mezclando",
      "vaciando",
      "completo",
    ];
    const currentIndex = phases.indexOf(state.phase);
    setProgress((currentIndex / (phases.length - 1)) * 100);
  }, [state.phase]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const getPhaseDescription = (phase: string) => {
    const descriptions = {
      inactivo: "Sistema en espera",
      pesando_a: "Pesando producto A",
      transfiriendo_a: "Transfiriendo A al mezclador",
      pesando_b: "Pesando producto B",
      transfiriendo_b: "Transfiriendo B al mezclador",
      mezclando: "Proceso de mezclado activo",
      vaciando: "Vaciando mezclador",
      completo: "Proceso completado",
    };
    return descriptions[phase as keyof typeof descriptions] || phase;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-screen">
          {/* Panel Principal del Proceso */}
          <div className="lg:col-span-3 bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-8 shadow-2xl border border-slate-600">
            {/* Header con título y reloj */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <h1 className="text-3xl font-bold text-white tracking-wide">
                  SISTEMA HMI - MEZCLADORA QUÍMICA
                </h1>
              </div>
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl px-6 py-3 shadow-lg">
                <div className="text-white font-mono text-xl font-bold">
                  {formatTime(currentTime)}
                </div>
                <div className="text-emerald-100 font-mono text-sm text-center">
                  {formatDate(currentTime)}
                </div>
              </div>
            </div>

            {/* Barra de estado del proceso */}
            <div className="bg-slate-900 rounded-xl p-4 mb-6 border border-slate-600">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300 font-medium">
                  Estado del Proceso:
                </span>
                <span className="text-cyan-400 font-bold">
                  {getPhaseDescription(state.phase)}
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-500 ease-out shadow-lg"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-right text-slate-400 text-sm mt-1">
                {Math.round(progress)}% completado
              </div>
            </div>

            {/* Visualización Principal del Proceso */}
            <div className="bg-gradient-to-br from-slate-700 to-slate-600 rounded-xl p-6 h-96 border border-slate-500 shadow-inner">
              <svg viewBox="0 0 900 400" className="w-full h-full">
                {/* Definiciones de gradientes y filtros */}
                <defs>
                  <linearGradient
                    id="tankGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                  <linearGradient
                    id="liquidA"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                  <linearGradient
                    id="liquidB"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                  <linearGradient
                    id="liquidMixed"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Depósito A */}
                <g>
                  {/* Tanque cilíndrico A con efecto 3D */}
                  <ellipse
                    cx="120"
                    cy="60"
                    rx="45"
                    ry="10"
                    fill="url(#tankGradient)"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <rect
                    x="75"
                    y="60"
                    width="90"
                    height="120"
                    fill="#f1f5f9"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="120"
                    cy="180"
                    rx="45"
                    ry="10"
                    fill="url(#tankGradient)"
                    stroke="#475569"
                    strokeWidth="2"
                  />

                  {/* Líquido A con animación */}
                  <rect
                    x="77"
                    y={62 + (118 - state.sensors.a * 1.18)}
                    width="86"
                    height={state.sensors.a * 1.18}
                    fill="url(#liquidA)"
                    opacity="0.9"
                  />
                  <ellipse
                    cx="120"
                    cy={62 + (118 - state.sensors.a * 1.18)}
                    rx="43"
                    ry="8"
                    fill="url(#liquidA)"
                    opacity="0.9"
                  />

                  <text
                    x="120"
                    y="40"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="14"
                    fontWeight="bold"
                  >
                    DEPÓSITO A
                  </text>
                  <text
                    x="120"
                    y="200"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    {state.sensors.a}kg
                  </text>

                  {/* Válvula A moderna */}
                  <rect
                    x="105"
                    y="185"
                    width="30"
                    height="20"
                    rx="5"
                    fill={state.valves.va ? "#10b981" : "#ef4444"}
                    stroke="#374151"
                    strokeWidth="2"
                    filter={state.valves.va ? "url(#glow)" : ""}
                  />
                  <text
                    x="120"
                    y="197"
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    VA
                  </text>
                  <text
                    x="120"
                    y="220"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                  >
                    Válvula A
                  </text>

                  {/* Sensor A */}
                  <circle
                    cx="50"
                    cy="120"
                    r="12"
                    fill="#64748b"
                    stroke="#1e293b"
                    strokeWidth="2"
                  />
                  <circle
                    cx="50"
                    cy="120"
                    r="6"
                    fill={state.sensors.a > 0 ? "#10b981" : "#ef4444"}
                  />
                  <text
                    x="50"
                    y="145"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="9"
                  >
                    Sensor A
                  </text>
                </g>

                {/* Depósito B */}
                <g>
                  {/* Tanque cilíndrico B */}
                  <ellipse
                    cx="280"
                    cy="60"
                    rx="45"
                    ry="10"
                    fill="url(#tankGradient)"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <rect
                    x="235"
                    y="60"
                    width="90"
                    height="120"
                    fill="#f1f5f9"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="280"
                    cy="180"
                    rx="45"
                    ry="10"
                    fill="url(#tankGradient)"
                    stroke="#475569"
                    strokeWidth="2"
                  />

                  {/* Líquido B */}
                  <rect
                    x="237"
                    y={62 + (118 - state.sensors.b * 1.18)}
                    width="86"
                    height={state.sensors.b * 1.18}
                    fill="url(#liquidB)"
                    opacity="0.9"
                  />
                  <ellipse
                    cx="280"
                    cy={62 + (118 - state.sensors.b * 1.18)}
                    rx="43"
                    ry="8"
                    fill="url(#liquidB)"
                    opacity="0.9"
                  />

                  <text
                    x="280"
                    y="40"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="14"
                    fontWeight="bold"
                  >
                    DEPÓSITO B
                  </text>
                  <text
                    x="280"
                    y="200"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    {state.sensors.b}kg
                  </text>

                  {/* Válvula B */}
                  <rect
                    x="265"
                    y="185"
                    width="30"
                    height="20"
                    rx="5"
                    fill={state.valves.vb ? "#10b981" : "#ef4444"}
                    stroke="#374151"
                    strokeWidth="2"
                    filter={state.valves.vb ? "url(#glow)" : ""}
                  />
                  <text
                    x="280"
                    y="197"
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    VB
                  </text>
                  <text
                    x="280"
                    y="220"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                  >
                    Válvula B
                  </text>

                  {/* Sensor B */}
                  <circle
                    cx="350"
                    cy="120"
                    r="12"
                    fill="#64748b"
                    stroke="#1e293b"
                    strokeWidth="2"
                  />
                  <circle
                    cx="350"
                    cy="120"
                    r="6"
                    fill={state.sensors.b > 0 ? "#10b981" : "#ef4444"}
                  />
                  <text
                    x="350"
                    y="145"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="9"
                  >
                    Sensor B
                  </text>
                </g>

                {/* Recipiente C (Báscula) */}
                <g>
                  <rect
                    x="165"
                    y="250"
                    width="70"
                    height="70"
                    rx="8"
                    fill="#f1f5f9"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <rect
                    x="167"
                    y={252 + (68 - state.sensors.c * 0.68)}
                    width="66"
                    height={state.sensors.c * 0.68}
                    fill="#a855f7"
                    opacity="0.9"
                    rx="6"
                  />

                  <text
                    x="200"
                    y="235"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="14"
                    fontWeight="bold"
                  >
                    BÁSCULA C
                  </text>
                  <text
                    x="200"
                    y="340"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    {state.sensors.c}kg
                  </text>

                  {/* Válvula C */}
                  <rect
                    x="185"
                    y="325"
                    width="30"
                    height="20"
                    rx="5"
                    fill={state.valves.vc ? "#10b981" : "#ef4444"}
                    stroke="#374151"
                    strokeWidth="2"
                    filter={state.valves.vc ? "url(#glow)" : ""}
                  />
                  <text
                    x="200"
                    y="337"
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    VC
                  </text>
                  <text
                    x="200"
                    y="360"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                  >
                    Válvula C
                  </text>

                  {/* Sensor C */}
                  <circle
                    cx="125"
                    cy="285"
                    r="12"
                    fill="#64748b"
                    stroke="#1e293b"
                    strokeWidth="2"
                  />
                  <circle
                    cx="125"
                    cy="285"
                    r="6"
                    fill={state.sensors.c > 0 ? "#10b981" : "#ef4444"}
                  />
                  <text
                    x="125"
                    y="310"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="9"
                  >
                    Sensor C
                  </text>
                </g>

                {/* Mezclador M */}
                <g>
                  {/* Tanque cilíndrico M */}
                  <ellipse
                    cx="500"
                    cy="280"
                    rx="60"
                    ry="12"
                    fill="url(#tankGradient)"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <rect
                    x="440"
                    y="280"
                    width="120"
                    height="90"
                    fill="#f1f5f9"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="500"
                    cy="370"
                    rx="60"
                    ry="12"
                    fill="url(#tankGradient)"
                    stroke="#475569"
                    strokeWidth="2"
                  />

                  {/* Líquido en mezclador */}
                  <rect
                    x="442"
                    y={282 + (88 - state.sensors.m * 0.88)}
                    width="116"
                    height={state.sensors.m * 0.88}
                    fill="url(#liquidMixed)"
                    opacity="0.9"
                  />
                  <ellipse
                    cx="500"
                    cy={282 + (88 - state.sensors.m * 0.88)}
                    rx="58"
                    ry="10"
                    fill="url(#liquidMixed)"
                    opacity="0.9"
                  />

                  <text
                    x="500"
                    y="265"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="14"
                    fontWeight="bold"
                  >
                    MEZCLADOR M
                  </text>
                  <text
                    x="500"
                    y="395"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    {state.sensors.m}kg
                  </text>

                  {/* Hélice moderna con animación */}
                  {state.motor && (
                    <g
                      transform={`translate(500, 325) rotate(${
                        Date.now() / 8
                      })`}
                    >
                      <line
                        x1="-30"
                        y1="0"
                        x2="30"
                        y2="0"
                        stroke="#1e293b"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <line
                        x1="0"
                        y1="-30"
                        x2="0"
                        y2="30"
                        stroke="#1e293b"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <line
                        x1="-21"
                        y1="-21"
                        x2="21"
                        y2="21"
                        stroke="#1e293b"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <line
                        x1="21"
                        y1="-21"
                        x2="-21"
                        y2="21"
                        stroke="#1e293b"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="8"
                        fill="#374151"
                        stroke="#1e293b"
                        strokeWidth="2"
                      />
                    </g>
                  )}

                  {/* Motor moderno */}
                  <rect
                    x="470"
                    y="240"
                    width="60"
                    height="30"
                    rx="8"
                    fill={state.motor ? "#10b981" : "#64748b"}
                    stroke="#374151"
                    strokeWidth="2"
                    filter={state.motor ? "url(#glow)" : ""}
                  />
                  <text
                    x="500"
                    y="258"
                    textAnchor="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    MOTOR
                  </text>

                  {/* Válvula M */}
                  <rect
                    x="485"
                    y="375"
                    width="30"
                    height="20"
                    rx="5"
                    fill={state.valves.vm ? "#10b981" : "#ef4444"}
                    stroke="#374151"
                    strokeWidth="2"
                    filter={state.valves.vm ? "url(#glow)" : ""}
                  />
                  <text
                    x="500"
                    y="387"
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    VM
                  </text>
                  <text
                    x="500"
                    y="410"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                  >
                    Válvula M
                  </text>

                  {/* Sensor M */}
                  <circle
                    cx="360"
                    cy="325"
                    r="12"
                    fill="#64748b"
                    stroke="#1e293b"
                    strokeWidth="2"
                  />
                  <circle
                    cx="360"
                    cy="325"
                    r="6"
                    fill={state.sensors.m > 0 ? "#10b981" : "#ef4444"}
                  />
                  <text
                    x="360"
                    y="350"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="9"
                  >
                    Sensor M
                  </text>

                  {/* Sensor F */}
                  <circle
                    cx="580"
                    cy="355"
                    r="12"
                    fill="#64748b"
                    stroke="#1e293b"
                    strokeWidth="2"
                  />
                  <circle
                    cx="580"
                    cy="355"
                    r="6"
                    fill={state.sensors.f ? "#10b981" : "#ef4444"}
                  />
                  <text
                    x="580"
                    y="380"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="9"
                  >
                    Sensor F
                  </text>
                </g>

                {/* Salida moderna */}
                <g>
                  <rect
                    x="650"
                    y="380"
                    width="60"
                    height="30"
                    rx="8"
                    fill="#f1f5f9"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  <text
                    x="680"
                    y="370"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    SALIDA
                  </text>
                </g>

                {/* Tuberías modernas con gradiente */}
                <g
                  stroke="#475569"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                >
                  {/* Tubería de A a C */}
                  <path d="M 120 205 L 120 225 L 200 225 L 200 250" />
                  {/* Tubería de B a C */}
                  <path d="M 280 205 L 280 225 L 200 225" />
                  {/* Tubería de C a M */}
                  <path d="M 200 345 L 200 365 L 500 365 L 500 370" />
                  {/* Tubería de M a salida */}
                  <path d="M 500 395 L 500 415 L 680 415 L 680 395" />
                </g>

                {/* Efectos de flujo cuando las válvulas están abiertas */}
                {state.valves.va && (
                  <g>
                    <circle
                      cx="120"
                      cy="215"
                      r="3"
                      fill="#60a5fa"
                      opacity="0.8"
                    >
                      <animate
                        attributeName="cy"
                        values="215;240"
                        dur="0.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                )}
                {state.valves.vb && (
                  <g>
                    <circle
                      cx="280"
                      cy="215"
                      r="3"
                      fill="#34d399"
                      opacity="0.8"
                    >
                      <animate
                        attributeName="cy"
                        values="215;240"
                        dur="0.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                )}
                {state.valves.vc && (
                  <g>
                    <circle
                      cx="200"
                      cy="355"
                      r="3"
                      fill="#a855f7"
                      opacity="0.8"
                    >
                      <animate
                        attributeName="cy"
                        values="355;380"
                        dur="0.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                )}
                {state.valves.vm && (
                  <g>
                    <circle
                      cx="500"
                      cy="405"
                      r="3"
                      fill="#fbbf24"
                      opacity="0.8"
                    >
                      <animate
                        attributeName="cy"
                        values="405;430"
                        dur="0.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Panel de Control Lateral Moderno */}
          <div className="lg:col-span-1 space-y-4">
            {/* Botón de Marcha Principal */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-6 shadow-xl border border-slate-600">
              <div className="text-center mb-4">
                <div className="inline-flex items-center bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  SISTEMA ON
                </div>
              </div>
              <button
                onClick={startProcess}
                disabled={
                  state.isRunning || state.sensors.c > 0 || state.sensors.m > 0
                }
                className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 disabled:from-gray-500 disabled:to-gray-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all duration-200 hover:scale-105 disabled:scale-100 border-2 border-emerald-400 disabled:border-gray-500"
              >
                <Play size={20} className="inline mr-2" />
                PULSADOR MARCHA
              </button>
            </div>

            {/* Control de Sensores Moderno */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-6 shadow-xl border border-slate-600">
              <h3 className="text-center font-bold mb-4 text-white text-lg flex items-center justify-center">
                <Activity className="mr-2" size={20} />
                CONTROL DE SENSORES
              </h3>

              <div className="space-y-3">
                {[
                  {
                    name: "Sensor A",
                    active: state.sensors.a > 0,
                    value: `${state.sensors.a}kg`,
                  },
                  {
                    name: "Sensor B",
                    active: state.sensors.b > 0,
                    value: `${state.sensors.b}kg`,
                  },
                  {
                    name: "Sensor C",
                    active: state.sensors.c > 0,
                    value: `${state.sensors.c}kg`,
                  },
                  {
                    name: "Sensor M",
                    active: state.sensors.m > 0,
                    value: `${state.sensors.m}kg`,
                  },
                  {
                    name: "Sensor F",
                    active: state.sensors.f,
                    value: state.sensors.f ? "VACÍO" : "LLENO",
                  },
                ].map((sensor, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-slate-900 border border-slate-600 px-4 py-3 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          sensor.active
                            ? "bg-emerald-400 shadow-lg shadow-emerald-400/50"
                            : "bg-red-400 shadow-lg shadow-red-400/50"
                        } animate-pulse`}
                      ></div>
                      <span className="text-slate-200 font-medium">
                        {sensor.name}
                      </span>
                    </div>
                    <span className="text-cyan-400 font-mono text-sm">
                      {sensor.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Controles de Proceso */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-6 shadow-xl border border-slate-600">
              <h3 className="text-center font-bold mb-4 text-white text-lg flex items-center justify-center">
                <Settings className="mr-2" size={20} />
                CONTROLES
              </h3>

              <div className="space-y-3">
                <button
                  onClick={pauseProcess}
                  disabled={!state.isRunning}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:from-gray-500 disabled:to-gray-600 text-white py-3 rounded-lg font-bold shadow-lg transform transition-all duration-200 hover:scale-105 disabled:scale-100"
                >
                  <Pause size={16} className="inline mr-2" />
                  PAUSAR
                </button>

                <button
                  onClick={resetProcess}
                  disabled={state.isRunning}
                  className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-500 disabled:to-gray-600 text-white py-3 rounded-lg font-bold shadow-lg transform transition-all duration-200 hover:scale-105 disabled:scale-100"
                >
                  <RotateCcw size={16} className="inline mr-2" />
                  RESET
                </button>
              </div>
            </div>

            {/* Estado de Válvulas */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-6 shadow-xl border border-slate-600">
              <h3 className="text-center font-bold mb-4 text-white text-lg">
                ESTADO VÁLVULAS
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "VA", active: state.valves.va },
                  { name: "VB", active: state.valves.vb },
                  { name: "VC", active: state.valves.vc },
                  { name: "VM", active: state.valves.vm },
                ].map((valve, index) => (
                  <div
                    key={index}
                    className="bg-slate-900 border border-slate-600 px-3 py-2 rounded-lg text-center"
                  >
                    <div
                      className={`w-4 h-4 rounded-full mx-auto mb-1 ${
                        valve.active
                          ? "bg-emerald-400 shadow-lg shadow-emerald-400/50"
                          : "bg-red-400 shadow-lg shadow-red-400/50"
                      } animate-pulse`}
                    ></div>
                    <span className="text-slate-200 font-mono text-sm">
                      {valve.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Estado del Motor */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-6 shadow-xl border border-slate-600">
              <h3 className="text-center font-bold mb-4 text-white text-lg">
                MOTOR MEZCLADOR
              </h3>

              <div className="text-center">
                <div
                  className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center ${
                    state.motor
                      ? "bg-emerald-500 shadow-lg shadow-emerald-500/50"
                      : "bg-slate-600"
                  } transition-all duration-300`}
                >
                  <div
                    className={`w-8 h-8 border-4 border-white rounded-full ${
                      state.motor ? "animate-spin" : ""
                    }`}
                  ></div>
                </div>
                <span
                  className={`font-bold text-lg ${
                    state.motor ? "text-emerald-400" : "text-slate-400"
                  }`}
                >
                  {state.motor ? "ACTIVO" : "INACTIVO"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MixingProcess;
