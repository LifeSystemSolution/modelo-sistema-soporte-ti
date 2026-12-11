/* Planes y módulos: qué incluye cada plan y cuál está activo (?plan=basico|control|completo|custom&mods=) */
(function () {
  const LD = (window.LD = window.LD || {});

  const MODULOS = {
    tickets: { nombre: 'Tickets con urgencia 0–100', plan: 'basico', fijo: true, desc: 'Cada pedido de ayuda entra con su puntaje, prioridad P1–P4, plazo y técnico asignado. La cola del técnico se ordena sola.' },
    asistente: { nombre: 'Asistente para empleados', plan: 'basico', fijo: true, desc: 'El empleado elige el tema, sigue pasos guiados y, si no se resuelve, el ticket se crea con lo que ya intentó.' },
    equipos: { nombre: 'Inventario de equipos', plan: 'basico', desc: 'Cada PC con código patrimonial, salud del disco y la RAM, garantía y sus tickets.' },
    kb: { nombre: 'Guías de solución', plan: 'control', desc: 'Los pasos que usa el asistente, con su porcentaje de éxito. TI los edita.' },
    mantenimiento: { nombre: 'Mantenimientos preventivos', plan: 'control', desc: 'Calendario por área, atrasados y registro de lo hecho en cada equipo.' },
    tablero: { nombre: 'Tablero de la jefatura', plan: 'control', desc: 'Tickets abiertos, plazos por vencer, carga por técnico y alertas del día.' },
    reportes: { nombre: 'Reportes y ahorro', plan: 'completo', desc: 'Hoy, 7 y 30 días: cumplimiento de plazos, satisfacción, lo que resolvió el asistente y las horas ahorradas. Exporta a Excel.' },
    portal: { nombre: 'Reporte desde la web', plan: 'completo', desc: 'Cualquier empleado reporta un problema desde la web del proveedor de soporte y entra como ticket con su urgencia.' }
  };

  const BASICO = ['tickets', 'asistente', 'equipos'];
  const CONTROL = BASICO.concat(['kb', 'mantenimiento', 'tablero']);
  const PLANES = {
    basico: { nombre: 'Básico', para: 'Empresa que quiere dejar de pedir soporte por WhatsApp: tickets ordenados por urgencia y un asistente.', mods: BASICO },
    control: { nombre: 'Control', para: 'Área de TI que quiere adelantarse: guías editables, mantenimientos y un tablero para la jefatura.', mods: CONTROL },
    completo: { nombre: 'Completo', para: 'Empresa que quiere medir el soporte: reportes de plazos y ahorro, y reporte de problemas desde la web.', mods: Object.keys(MODULOS) }
  };

  function planActual() {
    const q = new URLSearchParams(location.search);
    let clave = q.get('plan');
    let mods = q.get('mods');
    if (clave) {
      try { sessionStorage.setItem('lifedesk-plan', clave); sessionStorage.setItem('lifedesk-mods', mods || ''); } catch (e) { /* */ }
    } else {
      try { clave = sessionStorage.getItem('lifedesk-plan'); mods = sessionStorage.getItem('lifedesk-mods'); } catch (e) { clave = null; }
    }
    if (clave === 'custom') {
      const lista = String(mods || '').split(',').filter(m => MODULOS[m]);
      Object.keys(MODULOS).forEach(m => { if (MODULOS[m].fijo && !lista.includes(m)) lista.push(m); });
      return { clave: 'custom', nombre: 'A tu medida', mods: lista };
    }
    if (!PLANES[clave]) clave = 'completo';
    return Object.assign({ clave }, PLANES[clave]);
  }

  /* Qué módulo necesita cada pantalla del sistema (ajustes no depende de ninguno) */
  const VISTA_MOD = { asistente: 'asistente', 'mis-tickets': 'tickets', cola: 'tickets', tickets: 'tickets', 'mi-equipo': 'equipos', equipos: 'equipos', kb: 'kb', mantenimiento: 'mantenimiento', tablero: 'tablero', reportes: 'reportes' };

  const planDe = mod => (MODULOS[mod] ? PLANES[MODULOS[mod].plan] : null);
  LD.planes = { MODULOS, PLANES, VISTA_MOD, planActual, planDe, WHATSAPP: '51957111471' };
})();
