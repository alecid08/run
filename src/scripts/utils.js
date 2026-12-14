export function mostrarToast(mensaje, tipo = 'success') {
    const toast = document.createElement('div');
    const colores = {
        success: 'bg-primary-container text-on-primary-container',
        error: 'bg-secondary text-on-primary',
        warning: 'bg-primary-container text-on-primary-container',
        info: 'bg-tertiary text-on-tertiary'
    };
    toast.className = `fixed bottom-6 right-6 z-50 px-6 py-4 brutal-border brutal-shadow font-headline font-bold uppercase ${colores[tipo] || colores.success} transition-all duration-300 transform translate-y-0 opacity-100`;
    toast.textContent = mensaje;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 3000);
    }, 2500);
}

export function formatearTiempo(segundos) {
    const hrs = Math.floor(segundos / 3600);
    const mins = Math.floor((segundos % 3600) / 60);
    const secs = Math.floor(segundos % 60);

    const pad = (n) => String(n).padStart(2, '0');

    if (hrs > 0) {
        return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    }
    return `${pad(mins)}:${pad(secs)}`;
}

export function obtenerDiaActual() {
    const d = new Date();
    const dayName = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'][d.getDay()];
    return dayName;
}

export function semanaISO(fecha) {
    const d = new Date(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

export function calcularZonaHR(hr) {
    if (hr <= 124) return 'z1';
    if (hr <= 145) return 'z2';
    if (hr <= 165) return 'z3';
    if (hr <= 186) return 'z4';
    return 'z5';
}

export function paceASeconds(paceStr) {
    if (!paceStr) return 0;
    const parts = paceStr.replace("/km", "").replace("min/km", "").trim().split(':');
    if (parts.length === 2) {
        return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }
    return 0;
}

export function totalSegundosAPace(totalSecs) {
    if (isNaN(totalSecs) || totalSecs <= 0) return "--:--";
    const mins = Math.floor(totalSecs / 60);
    const secs = Math.round(totalSecs % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function obtenerRPELabel(val) {
    const rpeLabels = {
        1: '1 - Muy suave',
        2: '2 - Suave',
        3: '3 - Moderado',
        4: '4 - Algo duro',
        5: '5 - Duro',
        6: '6 - Bastante duro',
        7: '7 - Muy duro',
        8: '8 - Durísimo',
        9: '9 - Esfuerzo máximo',
        10: '10 - Agotamiento total'
    };
    return rpeLabels[val] || `${val}`;
}

export function cleanPaceString(paceStr) {
    if (!paceStr) return "";
    return paceStr.replace("/km", "").replace("min/km", "").trim();
}

export function getPaceMidpoint(paceStr) {
    const cleanStr = cleanPaceString(paceStr);
    if (cleanStr.includes('-')) {
        const parts = cleanStr.split('-');
        const sec1 = paceASeconds(parts[0].trim());
        const sec2 = paceASeconds(parts[1].trim());
        if (sec1 > 0 && sec2 > 0) {
            return (sec1 + sec2) / 2;
        }
        return sec1 > 0 ? sec1 : sec2;
    }
    return paceASeconds(cleanStr);
}

export function adjustPace(paceStr, pctChange) {
    const suffix = paceStr.includes('/km') ? '/km' : '';
    const cleanStr = cleanPaceString(paceStr);
    if (cleanStr.includes('-')) {
        const parts = cleanStr.split('-');
        const sec1 = paceASeconds(parts[0].trim());
        const sec2 = paceASeconds(parts[1].trim());
        const newSec1 = Math.round(sec1 * (1 + pctChange));
        const newSec2 = Math.round(sec2 * (1 + pctChange));
        return `${totalSegundosAPace(newSec1)}-${totalSegundosAPace(newSec2)}${suffix}`;
    } else {
        const secs = paceASeconds(cleanStr);
        const newSecs = Math.round(secs * (1 + pctChange));
        return `${totalSegundosAPace(newSecs)}${suffix}`;
    }
}

export function haversine(p1, p2) {
    const R = 6371e3; // Earth radius in meters
    const phi1 = p1.lat * Math.PI / 180;
    const phi2 = p2.lat * Math.PI / 180;
    const deltaPhi = (p2.lat - p1.lat) * Math.PI / 180;
    const deltaLambda = (p2.lon - p1.lon) * Math.PI / 180;

    const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
              Math.cos(phi1) * Math.cos(phi2) *
              Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // in meters
}
