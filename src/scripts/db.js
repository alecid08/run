import { mostrarToast } from './utils.js';
import { ATLETA, getSessionsForWeek } from './athlete.js';

export const DB = {
    // ── INICIALIZACIÓN ──
    initLocalStorageData: () => {
        if (typeof localStorage === 'undefined') return;
        // 1. config_atleta
        let config = JSON.parse(localStorage.getItem('config_atleta') || '{}');
        let configUpdated = false;
        if (!config.vdot_actual) { config.vdot_actual = ATLETA.vdot_actual; configUpdated = true; }
        if (!config.semana_actual) { config.semana_actual = ATLETA.semana_actual; configUpdated = true; }
        if (!config.fase_actual) { config.fase_actual = ATLETA.fase_actual; configUpdated = true; }
        if (!config.checkpoints) { config.checkpoints = ATLETA.checkpoints; configUpdated = true; }
        if (!config.zonas) { 
            config.zonas = { ...ATLETA.zonas_hr, zona2_ritmo: "9:00" }; 
            configUpdated = true; 
        } else if (!config.zonas.zona2_ritmo) {
            config.zonas.zona2_ritmo = "9:00";
            configUpdated = true;
        }
        if (!config.fecha_inicio_plan) { config.fecha_inicio_plan = "2026-06-01"; configUpdated = true; }
        if (configUpdated) {
            localStorage.setItem('config_atleta', JSON.stringify(config));
        }

        // 2. plan_semanas
        if (!localStorage.getItem('plan_semanas')) {
            const planSemanas = [];
            const startPlanDate = new Date(config.fecha_inicio_plan + "T12:00:00");
            const checkpointWeeks = [4, 13, 16, 24];

            for (let w = 1; w <= 24; w++) {
                const weekStart = new Date(startPlanDate.getTime());
                weekStart.setDate(startPlanDate.getDate() + (w - 1) * 7);
                const weekEnd = new Date(weekStart.getTime());
                weekEnd.setDate(weekStart.getDate() + 6);

                const hasCheckpoint = checkpointWeeks.includes(w);

                const sessionsData = [];
                const daysOrder = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
                const weekSessions = getSessionsForWeek(w);

                daysOrder.forEach(d => {
                    const s = weekSessions[d] || { tipo: "Descanso", carrera: false, descripcion: "Descanso" };
                    sessionsData.push({
                        dia: d,
                        tipo: s.tipo,
                        carrera: s.carrera,
                        zona: s.zona || null,
                        duracion_min: s.duracion_min || null,
                        hr_cap: s.hr_cap || null,
                        pace_objetivo: s.pace_objetivo || null,
                        cadencia_objetivo: s.cadencia_objetivo || null,
                        descripcion: s.descripcion || ""
                    });
                });

                planSemanas.push({
                    semana_num: w,
                    fecha_inicio: weekStart.toISOString().split('T')[0],
                    fecha_fin: weekEnd.toISOString().split('T')[0],
                    sesiones: sessionsData,
                    checkpoint: hasCheckpoint
                });
            }
            localStorage.setItem('plan_semanas', JSON.stringify(planSemanas));
        }

        // 3. checkpoints
        if (!localStorage.getItem('checkpoints')) {
            const defaultCheckpoints = [
                {
                    "id": "cp1",
                    "semana_ref": 4,
                    "fecha_exacta": "2026-06-28",
                    "nombre": "Test 5K",
                    "objetivo_texto": "Validar base aeróbica post-fase adaptativa",
                    "objetivo_metrico": "Sub 22:30 (ritmo 4:30/km)",
                    "tipo": "test_campo",
                    "completado": false
                },
                {
                    "id": "cp2",
                    "semana_ref": 13,
                    "fecha_exacta": "2026-09-13",
                    "nombre": "Test 10K",
                    "objetivo_texto": "Validar progresión del mesociclo de Acumulación",
                    "objetivo_metrico": "Sub 42:00 (ritmo 4:12/km)",
                    "tipo": "test_campo",
                    "completado": false
                },
                {
                    "id": "cp3",
                    "semana_ref": 16,
                    "fecha_exacta": "2026-10-04",
                    "nombre": "Media Maratón",
                    "objetivo_texto": "Simular condiciones de carrera — mesociclo Transformación",
                    "objetivo_metrico": "Sub 1:24:00 (ritmo 3:59/km)",
                    "tipo": "carrera_control",
                    "completado": false
                },
                {
                    "id": "cp4",
                    "semana_ref": 24,
                    "fecha_exacta": "2026-11-15",
                    "nombre": "Marabana 2026 — OBJETIVO FINAL",
                    "objetivo_texto": "Maratón de La Habana",
                    "objetivo_metrico": "Sub 3:00:00 (ritmo 4:15/km)",
                    "tipo": "carrera_objetivo",
                    "completado": false
                }
            ];
            localStorage.setItem('checkpoints', JSON.stringify(defaultCheckpoints));
        } else {
            try {
                const cps = JSON.parse(localStorage.getItem('checkpoints'));
                const cp4 = cps.find(c => c.id === 'cp4');
                if (cp4 && cp4.fecha_exacta !== '2026-11-15') {
                    cp4.fecha_exacta = '2026-11-15';
                    localStorage.setItem('checkpoints', JSON.stringify(cps));
                }
            } catch (e) {
                console.error("Error al migrar fecha de checkpoints", e);
            }
        }

        // 4. sesiones_registradas
        if (!localStorage.getItem('sesiones_registradas')) {
            const existingSessions = localStorage.getItem('sesiones') || '[]';
            localStorage.setItem('sesiones_registradas', existingSessions);
        }

        // 5. gpx_historial
        if (!localStorage.getItem('gpx_historial')) {
            localStorage.setItem('gpx_historial', JSON.stringify([]));
        }
    },
    // ── SESIONES DE ENTRENAMIENTO ──
    getSesiones: () => {
        if (typeof localStorage === 'undefined') return [];
        return JSON.parse(localStorage.getItem('sesiones_registradas') || localStorage.getItem('sesiones') || '[]');
    },
    saveSesion: (sesion) => {
        if (typeof localStorage === 'undefined') return sesion;
        const sesiones = DB.getSesiones();
        sesion.id = Date.now();
        if (sesion.fecha) {
            sesion.fecha_iso = new Date(sesion.fecha + 'T12:00:00').toISOString();
        } else {
            sesion.fecha_iso = new Date().toISOString();
        }
        sesiones.unshift(sesion);
        sesiones.sort((a, b) => new Date(b.fecha_iso) - new Date(a.fecha_iso));
        localStorage.setItem('sesiones', JSON.stringify(sesiones));
        localStorage.setItem('sesiones_registradas', JSON.stringify(sesiones));
        
        // CHAT3 - Recalibración tras guardar sesión
        if (typeof window !== 'undefined' && typeof window.recalibrarZonas === 'function') {
            window.recalibrarZonas();
        }
        
        return sesion;
    },
    deleteSesion: (id) => {
        if (typeof localStorage === 'undefined') return;
        const idNum = Number(id);
        const sesiones = DB.getSesiones().filter(s => s.id !== idNum);
        localStorage.setItem('sesiones', JSON.stringify(sesiones));
        localStorage.setItem('sesiones_registradas', JSON.stringify(sesiones));
    },

    // ── REGISTRO NUTRICIONAL ──
    getNutricion: (fecha) => {
        if (typeof localStorage === 'undefined') return { alimentos: [], agua_ml: 0, proteina_total: 0, calorias_total: 0 };
        const key = 'nutricion_' + fecha;
        return JSON.parse(localStorage.getItem(key) || '{"alimentos":[],"agua_ml":0,"proteina_total":0,"calorias_total":0}');
    },
    saveNutricion: (fecha, data) => {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem('nutricion_' + fecha, JSON.stringify(data));
    },

    // ── TENDONES: REGISTRO DE PROTOCOLO ──
    getTendones: () => {
        if (typeof localStorage === 'undefined') return [];
        return JSON.parse(localStorage.getItem('tendones_log') || '[]');
    },
    saveTendon: (registro) => {
        if (typeof localStorage === 'undefined') return;
        const logs = DB.getTendones();
        registro.id = Date.now();
        logs.unshift(registro);
        localStorage.setItem('tendones_log', JSON.stringify(logs));
    },

    // ── CONFIGURACIÓN DEL ATLETA (VDOT actualizable) ──
    getConfig: () => {
        if (typeof localStorage === 'undefined') return {
            vdot_actual: ATLETA.vdot_actual,
            semana_actual: ATLETA.semana_actual,
            fase_actual: ATLETA.fase_actual,
            checkpoints: ATLETA.checkpoints
        };
        return JSON.parse(localStorage.getItem('config_atleta') || JSON.stringify({
            vdot_actual: ATLETA.vdot_actual,
            semana_actual: ATLETA.semana_actual,
            fase_actual: ATLETA.fase_actual,
            checkpoints: ATLETA.checkpoints
        }));
    },
    saveConfig: (config) => {
        if (typeof localStorage === 'undefined') return;
        localStorage.setItem('config_atleta', JSON.stringify(config));
    },

    // ── CHECKPOINTS ──
    getCheckpoints: () => {
        if (typeof localStorage === 'undefined') return ATLETA.checkpoints;
        const stored = localStorage.getItem('checkpoints');
        if (stored) {
            const cps = JSON.parse(stored);
            return cps.map(cp => {
                return {
                    ...cp,
                    semana: cp.semana_ref || cp.semana,
                    objetivo: cp.objetivo_metrico || cp.objetivo,
                    descripcion: cp.objetivo_texto || cp.descripcion,
                    tipo_checkpoint: cp.tipo_checkpoint || cp.tipo,
                    tipo: cp.tipo || cp.nombre // Friendly name for metric section compatibility
                };
            });
        }
        return ATLETA.checkpoints;
    },
    updateCheckpoint: (semana, resultado) => {
        if (typeof localStorage === 'undefined') return;
        const stored = localStorage.getItem('checkpoints');
        if (stored) {
            const cps = JSON.parse(stored);
            const cp = cps.find(c => c.semana_ref === semana || c.semana === semana);
            if (cp) {
                cp.completado = true;
                cp.resultado = resultado;
                cp.fecha_realizacion = new Date().toISOString();
            }
            localStorage.setItem('checkpoints', JSON.stringify(cps));
        }
        const config = DB.getConfig();
        if (config.checkpoints) {
            const oldCp = config.checkpoints.find(c => c.semana === semana);
            if (oldCp) {
                oldCp.completado = true;
                oldCp.resultado = resultado;
                oldCp.fecha = new Date().toISOString();
            }
            DB.saveConfig(config);
        }
    },

    // ── BACKUP ──
    exportarTodo: () => {
        if (typeof localStorage === 'undefined') return;
        const data = {
            export_date: new Date().toISOString(),
            local_storage_data: {}
        };
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key === 'sesiones' || key === 'tendones_log' || key === 'config_atleta' || key === 'carrera_checklist' || key === 'lastSection' || key.startsWith('nutricion_') || key === 'sesiones_registradas' || key === 'gpx_historial') {
                data.local_storage_data[key] = localStorage.getItem(key);
            }
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url;
        a.download = 'marabana_backup_' + new Date().toLocaleDateString('es-CU').replace(/\//g, '-') + '.json';
        a.click();
        mostrarToast('Backup de toda la aplicación exportado correctamente', 'success');
    },
    importarBackup: (file) => {
        if (typeof localStorage === 'undefined' || !file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.sesiones) localStorage.setItem('sesiones', JSON.stringify(data.sesiones));
                if (data.tendones) localStorage.setItem('tendones_log', JSON.stringify(data.tendones));
                if (data.config) localStorage.setItem('config_atleta', JSON.stringify(data.config));

                if (data.local_storage_data) {
                    for (const [key, val] of Object.entries(data.local_storage_data)) {
                        localStorage.setItem(key, val);
                    }
                }
                mostrarToast('Backup de toda la aplicación restaurado. Recargando...', 'success');
                setTimeout(() => location.reload(), 1500);
            } catch (err) {
                mostrarToast('Error al leer el backup: ' + err.message, 'error');
            }
        };
        reader.readAsText(file);
    }
};

// Hacer DB accesible globalmente para conservar compatibilidad con inline onclick handlers
if (typeof window !== 'undefined') {
    window.DB = DB;
}
