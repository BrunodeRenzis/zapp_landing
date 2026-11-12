<template>
  <!-- Cliente · "En curso" (marcado generado desde el diseño de Claude Design) -->
  <div class="pantalla">
    <div style="position: relative; width: 390px; height: 844px; display: flex; flex-direction: column; background: #F9EFE5; font-family: 'Montserrat', 'Segoe UI', sans-serif; color: #1E2A35; overflow: hidden">
      <div style="background: #375B8B; color: #FFFFFF; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between">
        <img :src="logo" alt="Zapp" style="width: 34px; height: 39px">
        <div style="display: flex; align-items: center; gap: 10px">
          <span style="font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 9999px; background: rgba(255,255,255,.15)">Gratis</span>
          <button type="button" aria-label="Notificaciones" style="border: 0; background: transparent; color: #FFFFFF; padding: 0; display: flex">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
          </button>
          <img :src="fotoLaura" alt="" style="width: 32px; height: 32px; border-radius: 9999px; object-fit: cover; display: block">
        </div>
      </div>
      <div style="flex-grow: 1; min-height: 0; overflow: hidden; padding: 16px">
        <div role="tablist" aria-label="Filtrar trabajos" style="display: flex; gap: 4px; padding: 4px; border-radius: 9999px; background: #FFFFFF; border: 1px solid rgba(81,131,148,.15); margin-bottom: 16px">
          <button type="button" role="tab" aria-selected="true" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; border: 0; border-radius: 9999px; background: #375B8B; color: #FFFFFF; font-size: 13px; font-weight: 600; padding: 7px 8px">En proceso <span style="min-width: 18px; padding: 0 5px; border-radius: 9999px; background: rgba(255,255,255,.2); font-size: 11px">2</span></button>
          <button type="button" role="tab" aria-selected="false" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; border: 0; border-radius: 9999px; background: transparent; color: #518394; font-size: 13px; font-weight: 600; padding: 7px 8px">Finalizados <span style="min-width: 18px; padding: 0 5px; border-radius: 9999px; background: rgba(81,131,148,.1); font-size: 11px">1</span></button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="background: #FFFFFF; border-radius: 24px; border: 1px solid rgba(0,0,0,.1); box-shadow: 0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1); padding: 16px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; align-items: flex-start; gap: 12px">
              <span style="width: 40px; height: 40px; border-radius: 16px; background: rgba(55,91,139,.1); color: #375B8B; display: flex; align-items: center; justify-content: center; flex-shrink: 0">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
              </span>
              <div style="flex-grow: 1; min-width: 0">
                <p style="font-family: var(--font-title); margin: 0; font-size: 15px; font-weight: 700; line-height: 1.35; color: #1E2A35">Pérdida de agua bajo la pileta</p>
                <p style="margin: 2px 0 0; font-size: 12px; color: #518394">Plomero · Caballito · <span style="white-space: nowrap">hace 1 d</span></p>
              </div>
              <span style="flex-shrink: 0; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 9999px; background: rgba(254,189,0,.3); color: #1E2A35; white-space: nowrap">Para confirmar</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px">
              <img :src="fotoJuan" alt="" style="width: 36px; height: 36px; border-radius: 9999px; object-fit: cover; display: block; flex-shrink: 0">
              <div style="flex-grow: 1; min-width: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1E2A35">Juan Pérez</p>
                <p style="margin: 0; font-size: 12px; color: #518394"><span style="color: #FEBD00"><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: -0.125em"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg></span> 4.8 · Profesional</p>
              </div>
              <div style="text-align: right; flex-shrink: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 700; color: #1E2A35">$&nbsp;18.000</p>
                <p style="margin: 0; display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: #518394">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
                  En garantía
                </p>
              </div>
            </div>
            <div>
              <div style="display: flex; gap: 4px" role="progressbar" aria-valuenow="3" aria-valuemin="1" aria-valuemax="4" aria-valuetext="Paso 3 de 4: El profesional terminó el trabajo">
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: #375B8B"></span>
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: #375B8B"></span>
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: #375B8B"></span>
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: rgba(81,131,148,.15)"></span>
              </div>
              <p style="margin: 4px 0 0; font-size: 11px; color: #518394">Paso 3 de 4 · El profesional terminó el trabajo</p>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; border-radius: 16px; padding: 10px 12px; background: rgba(254,189,0,.3); color: #1E2A35">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
              <p style="flex-grow: 1; min-width: 0; margin: 0; font-size: 13px; line-height: 1.35">Juan terminó. Revisá el trabajo y confirmá.</p>
              <a href="#" style="flex-shrink: 0; border-radius: 9999px; background: #FEBD00; color: #1E2A35; font-size: 12px; font-weight: 600; padding: 6px 14px; text-decoration: none">Confirmar</a>
            </div>
            <div style="display: flex; align-items: center; gap: 20px; font-size: 12px; font-weight: 600">
              <a href="#" style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 0; text-decoration: none">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg>
                Ir al chat
              </a>
              <button type="button" style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 0; border: 0; background: transparent; color: #518394; font-size: 12px; font-weight: 600">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle></svg>
                Más opciones
              </button>
            </div>
          </div>
          <div style="background: #FFFFFF; border-radius: 24px; border: 1px solid rgba(0,0,0,.1); box-shadow: 0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1); padding: 16px; display: flex; flex-direction: column; gap: 12px">
            <div style="display: flex; align-items: flex-start; gap: 12px">
              <span style="width: 40px; height: 40px; border-radius: 16px; background: rgba(55,91,139,.1); color: #375B8B; display: flex; align-items: center; justify-content: center; flex-shrink: 0">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"></path><path d="m18 15 4-4"></path><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"></path></svg>
              </span>
              <div style="flex-grow: 1; min-width: 0">
                <p style="font-family: var(--font-title); margin: 0; font-size: 15px; font-weight: 700; line-height: 1.35; color: #1E2A35">Arreglo de puerta del placard</p>
                <p style="margin: 2px 0 0; font-size: 12px; color: #518394">Carpintero · Caballito · <span style="white-space: nowrap">hace 2 d</span></p>
              </div>
              <span style="flex-shrink: 0; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 9999px; background: rgba(55,91,139,.1); color: #375B8B; white-space: nowrap">En proceso</span>
            </div>
            <div style="display: flex; align-items: center; gap: 12px">
              <img :src="fotoRoberto" alt="" style="width: 36px; height: 36px; border-radius: 9999px; object-fit: cover; display: block; flex-shrink: 0">
              <div style="flex-grow: 1; min-width: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 600; color: #1E2A35">Roberto Fernández</p>
                <p style="margin: 0; font-size: 12px; color: #518394">Profesional</p>
              </div>
              <div style="text-align: right; flex-shrink: 0">
                <p style="margin: 0; font-size: 14px; font-weight: 700; color: #1E2A35">$&nbsp;25.000</p>
                <p style="margin: 0; display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: #518394">
                  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
                  En garantía
                </p>
              </div>
            </div>
            <div>
              <div style="display: flex; gap: 4px" role="progressbar" aria-valuenow="3" aria-valuemin="1" aria-valuemax="4" aria-valuetext="Paso 3 de 4: Trabajo en proceso">
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: #375B8B"></span>
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: #375B8B"></span>
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: #375B8B"></span>
                <span style="height: 4px; flex: 1; border-radius: 9999px; background: rgba(81,131,148,.15)"></span>
              </div>
              <p style="margin: 4px 0 0; font-size: 11px; color: #518394">Paso 3 de 4 · Trabajo en proceso</p>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; border-radius: 16px; padding: 10px 12px; background: rgba(81,131,148,.1); color: #3F6B7B">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
              <p style="flex-grow: 1; min-width: 0; margin: 0; font-size: 13px; line-height: 1.35">Esperando que Roberto finalice el trabajo</p>
            </div>
            <div style="display: flex; align-items: center; gap: 20px; font-size: 12px; font-weight: 600">
              <a href="#" style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 0; text-decoration: none">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg>
                Ir al chat
              </a>
              <button type="button" style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 0; border: 0; background: transparent; color: #518394; font-size: 12px; font-weight: 600">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle></svg>
                Más opciones
              </button>
            </div>
          </div>
        </div>
      </div>
      <div aria-label="Navegación principal" style="background: #375B8B; display: flex; padding-bottom: 10px">
        <a href="#" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.8); text-decoration: none">
          <span style="width: 56px; height: 28px; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18M3 12h18M3 19h18"></path></svg></span>
          <span style="font-size: 10px; font-weight: 600">Solicitudes</span>
        </a>
        <a href="#" aria-current="page" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #FFFFFF; text-decoration: none">
          <span style="width: 56px; height: 28px; border-radius: 9999px; background: #FEBD00; color: #1E2A35; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2"></path></svg></span>
          <span style="font-size: 10px; font-weight: 700">En curso</span>
        </a>
        <a href="#" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.8); text-decoration: none">
          <span style="width: 56px; height: 28px; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35"></path></svg></span>
          <span style="font-size: 10px; font-weight: 600">Buscar</span>
        </a>
        <a href="#" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.8); text-decoration: none">
          <span style="width: 56px; height: 28px; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path></svg></span>
          <span style="font-size: 10px; font-weight: 600">Chat</span>
        </a>
        <a href="#" style="flex: 1; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.8); text-decoration: none">
          <span style="width: 56px; height: 28px; display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0z M20 21a8 8 0 0 0-16 0"></path></svg></span>
          <span style="font-size: 10px; font-weight: 600">Perfil</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import logo from '../../assets/imgs/logo/logo-zapp.svg'
// Fotos de las personas de ejemplo: Laura (clienta, también en el testimonio), Juan (plomero)
// y Roberto (carpintero)
import fotoLaura from '../../assets/imgs/personas/laura.jpg'
import fotoJuan from '../../assets/imgs/personas/juan.jpg'
import fotoRoberto from '../../assets/imgs/personas/roberto.jpg'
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
  color: #518394;
}
</style>
