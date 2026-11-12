<template>
  <!-- Profesional · "Inicio" sin el aviso de completar perfil (marcado generado desde el diseño de Claude Design) -->
  <div class="pantalla">
    <div style="position: relative; width: 390px; height: 844px; display: flex; flex-direction: column; background: #F9EFE5; font-family: 'Montserrat', 'Segoe UI', sans-serif; color: #1E2A35; overflow: hidden">
      <div style="background: #375B8B; color: #FFFFFF; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between">
        <img :src="logo" alt="Zapp" style="width: 34px; height: 39px">
        <div style="display: flex; align-items: center; gap: 10px">
          <span style="font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 9999px; background: rgba(255,255,255,.15)">Gratis</span>
          <button type="button" aria-label="Notificaciones" style="position: relative; border: 0; background: transparent; color: #FFFFFF; padding: 0; display: flex">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
          </button>
          <img :src="fotoJuan" alt="" style="width: 32px; height: 32px; border-radius: 9999px; object-fit: cover; display: block">
        </div>
      </div>
      <div style="flex-grow: 1; min-height: 0; overflow: hidden; padding: 16px">
    <div style="margin-bottom: 20px">
          <p style="font-family: var(--font-title); line-height: 1.15; margin: 0 0 8px; padding: 0 4px; font-size: 16px; font-weight: 700; color: #D87D4A">Solicitudes directas para vos · 1</p>
          <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="background: #FFFFFF; border-radius: 24px; border: 1px solid rgba(0,0,0,.1); box-shadow: 0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1); padding: 16px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; align-items: flex-start; gap: 12px">
              <span style="width: 40px; height: 40px; border-radius: 16px; background: rgba(55,91,139,.1); color: #375B8B; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></span>
              <div style="flex-grow: 1; min-width: 0">
                <p style="font-family: var(--font-title); margin: 0; font-size: 15px; font-weight: 700; line-height: 1.35; color: #1E2A35">Revisar pérdida en el inodoro</p>
                <p style="margin: 2px 0 0; font-size: 12px; color: #518394">Plomero · <span style="white-space: nowrap">hace 20 min</span> · <span style="font-weight: 600; color: #D97706; white-space: nowrap">Esta semana</span></p>
              </div>
              <span style="flex-shrink: 0; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 9999px; background: rgba(216,125,74,.1); color: #D87D4A; white-space: nowrap">Directa</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px">
              <img :src="fotoLaura" alt="" style="width: 36px; height: 36px; border-radius: 9999px; object-fit: cover; display: block; flex-shrink: 0">
              <div style="flex-grow: 1; min-width: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1E2A35">Laura Méndez</p>
                <p style="margin: 0; font-size: 12px; color: #518394"><span style="color: #FEBD00"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: -0.125em"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></span> 4.9 · Cliente</p>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; border-radius: 16px; padding: 10px 12px; background: rgba(216,125,74,.1); color: #D87D4A">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
              <p style="flex-grow: 1; min-width: 0; margin: 0; font-size: 13px; line-height: 1.35">Laura te pidió un presupuesto</p>
              <a href="#" style="flex-shrink: 0; border-radius: 9999px; background: #D87D4A; color: #FFFFFF; font-size: 12px; font-weight: 600; padding: 6px 14px; text-decoration: none">Responder</a>
            </div>
          </div>
          </div>
        </div>
        <div style="margin-bottom: 16px; display: flex; align-items: center; gap: 8px">
          <button type="button" aria-pressed="false" style="flex-shrink: 0; display: inline-flex; align-items: center; padding: 6px 12px; border-radius: 9999px; font-size: 13px; font-weight: 600; white-space: nowrap; background: #FFFFFF; border: 1px solid rgba(81,131,148,.25); color: #1E2A35">Urgentes</button>
          <button type="button" aria-pressed="true" style="flex-shrink: 0; display: inline-flex; align-items: center; padding: 6px 12px; border-radius: 9999px; font-size: 13px; font-weight: 600; white-space: nowrap; background: #375B8B; border: 1px solid #375B8B; color: #FFFFFF">Cerca de mí</button>
          <button type="button" style="margin-left: auto; flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; border-radius: 9999px; border: 1px solid rgba(81,131,148,.25); background: #FFFFFF; color: #1E2A35; font-size: 14px; font-weight: 600; padding: 6px 14px"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"></path></svg> Filtros</button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="background: #FFFFFF; border-radius: 24px; border: 1px solid rgba(0,0,0,.1); box-shadow: 0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1); padding: 16px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; align-items: flex-start; gap: 12px">
              <span style="width: 40px; height: 40px; border-radius: 16px; background: rgba(55,91,139,.1); color: #375B8B; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></span>
              <div style="flex-grow: 1; min-width: 0">
                <p style="font-family: var(--font-title); margin: 0; font-size: 15px; font-weight: 700; line-height: 1.35; color: #1E2A35">Cambio de canilla monocomando en baño</p>
                <p style="margin: 2px 0 0; font-size: 12px; color: #518394">Plomero · Almagro · <span style="white-space: nowrap">a 1,8 km</span> · <span style="white-space: nowrap">hace 35 min</span> · <span style="font-weight: 600; color: #D87D4A; white-space: nowrap">Urgente</span></p>
              </div>
              <span style="flex-shrink: 0; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 9999px; background: rgba(55,91,139,.1); color: #375B8B; white-space: nowrap">Nuevo</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px">
              <img :src="fotoMartin" alt="" style="width: 36px; height: 36px; border-radius: 9999px; object-fit: cover; display: block; flex-shrink: 0">
              <div style="flex-grow: 1; min-width: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1E2A35">Martín Sosa</p>
                <p style="margin: 0; font-size: 12px; color: #518394"><span style="color: #FEBD00"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: -0.125em"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></span> 4.7 · Cliente</p>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; border-radius: 16px; padding: 10px 12px; background: rgba(55,91,139,.1); color: #375B8B">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
              <p style="flex-grow: 1; min-width: 0; margin: 0; font-size: 13px; line-height: 1.35">Sé el primero en presupuestar</p>
              <a href="#" style="flex-shrink: 0; border-radius: 9999px; background: #375B8B; color: #FFFFFF; font-size: 12px; font-weight: 600; padding: 6px 14px; text-decoration: none">Presupuestar</a>
            </div>
          </div>
          <div style="background: #FFFFFF; border-radius: 24px; border: 1px solid rgba(0,0,0,.1); box-shadow: 0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1); padding: 16px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; align-items: flex-start; gap: 12px">
              <span style="width: 40px; height: 40px; border-radius: 16px; background: rgba(55,91,139,.1); color: #375B8B; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></span>
              <div style="flex-grow: 1; min-width: 0">
                <p style="font-family: var(--font-title); margin: 0; font-size: 15px; font-weight: 700; line-height: 1.35; color: #1E2A35">Destapar cañería de la cocina</p>
                <p style="margin: 2px 0 0; font-size: 12px; color: #518394">Plomero · Caballito · <span style="white-space: nowrap">a 0,9 km</span> · <span style="white-space: nowrap">hace 2 h</span> · <span style="font-weight: 600; color: #D97706; white-space: nowrap">Esta semana</span></p>
              </div>
              <span style="flex-shrink: 0; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 9999px; background: rgba(81,131,148,.1); color: #3F6B7B; white-space: nowrap">2 presupuestos</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px">
              <img :src="fotoSofia" alt="" style="width: 36px; height: 36px; border-radius: 9999px; object-fit: cover; display: block; flex-shrink: 0">
              <div style="flex-grow: 1; min-width: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1E2A35">Sofía Acosta</p>
                <p style="margin: 0; font-size: 12px; color: #518394">Cliente</p>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; border-radius: 16px; padding: 10px 12px; background: rgba(55,91,139,.1); color: #375B8B">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
              <p style="flex-grow: 1; min-width: 0; margin: 0; font-size: 13px; line-height: 1.35">Mandá tu presupuesto y diferenciate</p>
              <a href="#" style="flex-shrink: 0; border-radius: 9999px; background: #375B8B; color: #FFFFFF; font-size: 12px; font-weight: 600; padding: 6px 14px; text-decoration: none">Presupuestar</a>
            </div>
          </div>
          <div style="background: #FFFFFF; border-radius: 24px; border: 1px solid rgba(0,0,0,.1); box-shadow: 0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1); padding: 16px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; align-items: flex-start; gap: 12px">
              <span style="width: 40px; height: 40px; border-radius: 16px; background: rgba(55,91,139,.1); color: #375B8B; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></span>
              <div style="flex-grow: 1; min-width: 0">
                <p style="font-family: var(--font-title); margin: 0; font-size: 15px; font-weight: 700; line-height: 1.35; color: #1E2A35">Instalar termotanque eléctrico</p>
                <p style="margin: 2px 0 0; font-size: 12px; color: #518394">Plomero · Boedo · <span style="white-space: nowrap">a 3,2 km</span> · <span style="white-space: nowrap">hace 5 h</span> · <span style="font-weight: 600; color: #16A34A; white-space: nowrap">Sin urgencia</span></p>
              </div>
              <span style="flex-shrink: 0; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 9999px; background: rgba(81,131,148,.1); color: #3F6B7B; white-space: nowrap">1 presupuesto</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px">
              <span style="width: 36px; height: 36px; border-radius: 9999px; background: rgba(216,125,74,.15); color: #D87D4A; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; flex-shrink: 0">C</span>
              <div style="flex-grow: 1; min-width: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1E2A35">Carolina Ruiz</p>
                <p style="margin: 0; font-size: 12px; color: #518394"><span style="color: #FEBD00"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: -0.125em"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></span> 5.0 · Cliente</p>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; border-radius: 16px; padding: 10px 12px; background: rgba(55,91,139,.1); color: #375B8B">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
              <p style="flex-grow: 1; min-width: 0; margin: 0; font-size: 13px; line-height: 1.35">Mandá tu presupuesto y diferenciate</p>
              <a href="#" style="flex-shrink: 0; border-radius: 9999px; background: #375B8B; color: #FFFFFF; font-size: 12px; font-weight: 600; padding: 6px 14px; text-decoration: none">Presupuestar</a>
            </div>
          </div>
        </div>
      </div>
      <div aria-label="Navegación principal" style="background: #375B8B; display: flex; padding-bottom: 10px">
        <a href="#" aria-current="page" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #FFFFFF; text-decoration: none">
          <span style="position: relative; width: 56px; height: 28px; border-radius: 9999px; background: #FEBD00; color: #1E2A35; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"></path></svg></span>
          <span style="font-size: 10px; font-weight: 700">Inicio</span>
        </a>
        <a href="#" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.8); text-decoration: none">
          <span style="position: relative; width: 56px; height: 28px; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 3h6a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"></path></svg></span>
          <span style="font-size: 10px; font-weight: 600">Presupuestos</span>
        </a>
        <a href="#" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.8); text-decoration: none">
          <span style="position: relative; width: 56px; height: 28px; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg></span>
          <span style="font-size: 10px; font-weight: 600">Chat</span>
        </a>
        <a href="#" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.8); text-decoration: none">
          <span style="position: relative; width: 56px; height: 28px; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0z M20 21a8 8 0 0 0-16 0"></path></svg></span>
          <span style="font-size: 10px; font-weight: 600">Perfil</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import logo from '../../assets/imgs/logo/logo-zapp.svg'
// Fotos de las personas de ejemplo: Juan (el plomero que usa la app, también en el testimonio)
// y sus clientes Laura, Martín y Sofía. Carolina no tiene foto, como pasa en la app.
import fotoLaura from '../../assets/imgs/personas/laura.jpg'
import fotoJuan from '../../assets/imgs/personas/juan.jpg'
import fotoMartin from '../../assets/imgs/personas/martin.jpg'
import fotoSofia from '../../assets/imgs/personas/sofia.jpg'
</script>

<style scoped>
/* La pantalla trae sus propios estilos en línea; esto deshace los estilos
   generales de la landing que no aplican adentro del celular. */
.pantalla {
  line-height: normal;
}
.pantalla :is(h1, h2, h3) {
  font-family: 'Arvo', Georgia, serif;
  line-height: normal;
}
.pantalla :is(button, input, textarea, select) {
  font-family: inherit;
}
.pantalla svg {
  display: inline;
  max-width: none;
}
.pantalla a {
  color: #D87D4A;
}
</style>
