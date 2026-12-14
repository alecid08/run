export const ATLETA = {
    nombre: "Alejandro",
    peso_kg: 65,
    hrmax: 207,
    vdot_actual: 37,
    vdot_objetivo: 50,
    objetivo_carrera: "Sub 3:00:00",
    ritmo_objetivo_km: "4:15",
    fecha_marabana: new Date("2026-11-15"), // ajustar fecha exacta cuando se confirme

    zonas_hr: {
        z1: { min: 0, max: 124, label: "Recuperación", color: "#e8e3da" },
        z2: { min: 124, max: 145, label: "Aeróbico Base", color: "#ffcc00" },
        z3: { min: 145, max: 165, label: "Aeróbico Tempo", color: "#0055ff", text: "#ffffff" },
        z4: { min: 165, max: 186, label: "Umbral Lactato", color: "#e63b2e", text: "#ffffff" },
        z5: { min: 186, max: 207, label: "VO2 Máx", color: "#cc0000", text: "#ffffff" }
    },

    zonas_pace: {
        z1: { min: "9:30", max: "12:00", label: "Calentamiento" },
        z2_real: { min: "8:30", max: "9:30", label: "Zona 2 Real (cap 145 bpm)" },
        z3: { min: "6:30", max: "7:30", label: "Aeróbico Tempo" },
        umbral: { min: "4:45", max: "5:00", label: "Umbral de Lactato" },
        maraton: { min: "4:10", max: "4:20", label: "Ritmo Maratón Objetivo" },
        vo2max: { min: "3:45", max: "4:05", label: "Series VO2 Máx" }
    },

    cadencia: {
        actual: 150,
        semana1_objetivo: 165,
        semana2_objetivo: 168,
        semana3_objetivo: 170,
        meta: 175
    },

    proteina_minima_g: 130,
    calorias_descanso: 3000,
    calorias_sesion_larga: 4700,

    fase_actual: "Adaptativa",
    semana_actual: 2, // actualizar manualmente o desde localStorage

    checkpoints: [
        { semana: 4, tipo: "5K", objetivo: "Sub 22:30", descripcion: "Test contrarreloj 5K", completado: false, resultado: null },
        { semana: 13, tipo: "10K", objetivo: "Sub 42:00", descripcion: "Test contrarreloj 10K", completado: false, resultado: null },
        { semana: 16, tipo: "Medio Maratón", objetivo: "Sub 1:24:00", descripcion: "Test medio maratón", completado: false, resultado: null },
        { semana: 24, tipo: "Maratón", objetivo: "Sub 3:00:00", descripcion: "MARABANA 2026", completado: false, resultado: null }
    ],

    protocolo_tendones: {
        fases: ["Isométrico", "Excéntrico", "HSR (Heavy Slow Resistance)", "Pliométrico"],
        fase_actual: "Isométrico",
        ejercicios: [
            { nombre: "Elevaciones de talón isométricas", series: 5, reps: "45s", fase: "Isométrico" },
            { nombre: "Sentadilla isométrica en pared", series: 4, reps: "60s", fase: "Isométrico" },
            { nombre: "Elevaciones de talón excéntricas", series: 3, reps: "15", fase: "Excéntrico" },
            { nombre: "Romanian Deadlift lento", series: 3, reps: "8", fase: "HSR" },
            { nombre: "Saltos de caja unilateral", series: 4, reps: "8", fase: "Pliométrico" }
        ]
    },

    estructura_semanal: {
        lunes: { tipo: "Tendones + Movilidad", carrera: false, descripcion: "Protocolo HSR + CARs" },
        martes: { tipo: "Recuperación Activa", carrera: true, zona: "Z2", duracion_min: 45, hr_cap: 145, pace_objetivo: "8:30-9:30/km", cadencia_objetivo: 165 },
        miercoles: { tipo: "Calidad / Umbral", carrera: true, zona: "Z3-Z4", descripcion: "Ritmos específicos o tempo" },
        jueves: { tipo: "Recuperación Activa", carrera: true, zona: "Z2", duracion_min: 45, hr_cap: 145, pace_objetivo: "8:30-9:30/km", cadencia_objetivo: 165 },
        viernes: { tipo: "Calidad / Umbral", carrera: true, zona: "Z3-Z4", descripcion: "Ritmos específicos o umbral" },
        sabado: { tipo: "Intensidad Máxima", carrera: true, zona: "Z5", descripcion: "Series cortas, intervalos VO2 Máx" },
        domingo: { tipo: "Fondo Progresivo", carrera: true, zona: "Z1-Z3", descripcion: "Rodaje largo progresivo" }
    },

    alimentos_cubanos: [
        { id: "base_0", nombre: "Arroz blanco cocido", porcion_g: 200, calorias: 260, carbs: 57, proteina: 5, grasa: 0.4 },
        { id: "base_1", nombre: "Frijoles negros cocidos", porcion_g: 180, calorias: 220, carbs: 40, proteina: 15, grasa: 1 },
        { id: "base_2", nombre: "Huevo completo", porcion_g: 60, calorias: 90, carbs: 0.6, proteina: 7.5, grasa: 6 },
        { id: "base_3", nombre: "Plátano maduro", porcion_g: 100, calorias: 122, carbs: 31, proteina: 1.3, grasa: 0.4 },
        { id: "base_4", nombre: "Boniato hervido", porcion_g: 150, calorias: 130, carbs: 30, proteina: 2, grasa: 0.1 },
        { id: "base_5", nombre: "Pechuga de pollo", porcion_g: 150, calorias: 248, carbs: 0, proteina: 47, grasa: 5 },
        { id: "base_6", nombre: "Cerdo magro", porcion_g: 150, calorias: 280, carbs: 0, proteina: 42, grasa: 12 },
        { id: "base_7", nombre: "Pescado (tilapia)", porcion_g: 150, calorias: 180, carbs: 0, proteina: 38, grasa: 4 },
        { id: "base_8", nombre: "Yuca hervida", porcion_g: 150, calorias: 165, carbs: 39, proteina: 1.4, grasa: 0.3 },
        { id: "base_9", nombre: "Malanga hervida", porcion_g: 150, calorias: 147, carbs: 35, proteina: 2, grasa: 0.2 },
        { id: "base_10", nombre: "Pan de molde", porcion_g: 40, calorias: 106, carbs: 20, proteina: 3.5, grasa: 1.4 },
        { id: "base_11", nombre: "Leche de vaca", porcion_g: 240, calorias: 150, carbs: 12, proteina: 8, grasa: 8 },
        { id: "base_12", font_family: "Inter", nombre: "Pasta cocida (Espaguetis)", porcion_g: 150, calorias: 200, carbs: 40, proteina: 7, grasa: 1 },
        { id: "base_13", nombre: "Avena en hojuelas", porcion_g: 50, calorias: 190, carbs: 33, proteina: 7, grasa: 3 },
        { id: "base_14", nombre: "Plátano fruta (Guineo)", porcion_g: 120, calorias: 105, carbs: 27, proteina: 1.3, grasa: 0.3 },
        { id: "base_15", nombre: "Puré de papa", porcion_g: 150, calorias: 130, carbs: 25, proteina: 2, grasa: 2 },
        { id: "base_16", nombre: "Pan cubano", porcion_g: 60, calorias: 170, carbs: 33, proteina: 5, grasa: 1.5 },
        { id: "base_17", nombre: "Miel de abejas", porcion_g: 20, calorias: 60, carbs: 17, proteina: 0.1, grasa: 0 },
        { id: "base_18", nombre: "Jalea de guayaba", porcion_g: 30, calorias: 80, carbs: 20, proteina: 0.2, grasa: 0.1 },
        { id: "base_19", nombre: "Malta (bebida)", porcion_g: 250, calorias: 150, carbs: 37, proteina: 1, grasa: 0 },
        { id: "base_20", nombre: "Yogur natural", porcion_g: 200, calorias: 120, carbs: 9, proteina: 7, grasa: 6 },
        { id: "base_21", nombre: "Garbanzos cocidos", porcion_g: 150, calorias: 160, carbs: 27, proteina: 9, grasa: 2.5 },
        { id: "base_22", nombre: "Lentejas cocidas", porcion_g: 150, calorias: 170, carbs: 28, proteina: 13, grasa: 0.8 },
        { id: "base_23", nombre: "Maíz tierno hervido", porcion_g: 100, calorias: 96, carbs: 21, proteina: 3.4, grasa: 1.5 },
        { id: "base_24", nombre: "Galletas de sal (Soda)", porcion_g: 30, calorias: 130, carbs: 22, proteina: 3, grasa: 3 },
        { id: "base_25", nombre: "Piña en rodajas", porcion_g: 150, calorias: 75, carbs: 19, proteina: 0.8, grasa: 0.2 },
        { id: "base_26", nombre: "Pastel de guayaba", porcion_g: 50, calorias: 160, carbs: 36, proteina: 1, grasa: 3.5 }
    ],

    isotónico_casero: {
        nombre: "Isotónico Casero Marabana",
        por_litro: {
            agua_ml: 1000,
            sal_g: 5,
            azucar_g: 48, // 4 cucharadas
            limones: 2
        },
        sodio_por_litro_mg: 1950,
        carbs_por_litro_g: 48
    }
};

export const PLAN_ADAPTATIVO = [
    {
        semana: 1, tipo: "Carga", volumen_km: 43,
        miercoles: "3x10 min al umbral (4:45-5:00/km) | Rec 3 min entre series",
        viernes: "6x4 min Zona 3 (6:00-6:30/km) | Rec 2 min",
        sabado: "8x400m a 3:55-4:05/km | Rec 2 min caminando",
        domingo: "14 km progresivo: 9:00 → 7:30/km últimos 3 km"
    },
    {
        semana: 2, tipo: "Carga", volumen_km: 50,
        miercoles: "4x10 min al umbral (4:45-5:00/km) | Rec 3 min",
        viernes: "8x4 min Zona 3 | Rec 2 min",
        sabado: "10x400m a 3:55/km | Rec 90 seg",
        domingo: "17 km progresivo: 9:00 → 7:00/km últimos 4 km"
    },
    {
        semana: 3, tipo: "Choque", volumen_km: 55,
        miercoles: "5x10 min al umbral | Rec 2:30 min",
        viernes: "2x20 min Zona 3-4 continuo | Rec 5 min",
        sabado: "12x400m a 3:50/km | Rec 90 seg",
        domingo: "20 km progresivo: 9:00 → 6:45/km últimos 5 km"
    },
    {
        semana: 4, tipo: "Recuperación + TEST", volumen_km: 27,
        miercoles: "30 min suave Z2 + strides",
        viernes: "TEST 5K CONTRARRELOJ — Objetivo: Sub 22:30",
        sabado: "Descanso total o 20 min caminata",
        domingo: "10 km suave Z2"
    }
];

export function getSessionsForWeek(weekNumber) {
    const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    const res = {};

    if (weekNumber >= 1 && weekNumber <= 4) {
        // Adaptive weeks
        const info = PLAN_ADAPTATIVO[weekNumber - 1];
        res['lunes'] = {
            tipo: "Tendones + Movilidad",
            carrera: false,
            descripcion: "Protocolo Tendones | Isométrico + CARs de movilidad | No carrera"
        };
        res['martes'] = {
            tipo: "Z2 Recuperación",
            carrera: true,
            zona: "Z2",
            duracion_min: 45,
            hr_cap: 145,
            pace_objetivo: "8:30-9:30/km",
            cadencia_objetivo: 165,
            descripcion: "Z2 Recuperación | 45 min | FC cap: 145 bpm | Pace: 8:30-9:30/km | Cadencia: 165 spm"
        };
        res['miercoles'] = {
            tipo: "Calidad / Umbral",
            carrera: true,
            zona: "Z3-Z4",
            descripcion: info.miercoles
        };
        res['jueves'] = {
            tipo: "Z2 Recuperación",
            carrera: true,
            zona: "Z2",
            duracion_min: 45,
            hr_cap: 145,
            pace_objetivo: "8:30-9:30/km",
            cadencia_objetivo: 165,
            descripcion: "Z2 Recuperación | 45 min | FC cap: 145 bpm | Pace: 8:30-9:30/km | Cadencia: 165 spm"
        };
        res['viernes'] = {
            tipo: "Calidad / Umbral",
            carrera: true,
            zona: "Z3-Z4",
            descripcion: info.viernes
        };
        res['sabado'] = {
            tipo: "Intensidad Máxima (Series)",
            carrera: true,
            zona: "Z5",
            descripcion: info.sabado
        };
        res['domingo'] = {
            tipo: "Fondo Progresivo",
            carrera: true,
            zona: "Z1-Z3",
            descripcion: info.domingo
        };
    } else {
        // Plan weeks 5-24
        // We use standard estructura_semanal
        days.forEach(d => {
            const base = ATLETA.estructura_semanal[d];
            res[d] = {
                tipo: base.tipo,
                carrera: base.carrera,
                zona: base.zona,
                duracion_min: base.duracion_min,
                hr_cap: base.hr_cap,
                pace_objetivo: base.pace_objetivo,
                cadencia_objetivo: base.cadencia_objetivo,
                descripcion: base.descripcion
            };
        });
    }
    return res;
}

