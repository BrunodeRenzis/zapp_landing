<template>
  <!-- Cliente · "En curso", copiada del diseño de la app -->
  <div class="pantalla">
    <div class="app-header">
      <img :src="logo" alt="Zapp" class="app-header-logo">
      <div class="app-header-acciones">
        <span class="plan-chip">Gratis</span>
        <button type="button" aria-label="Notificaciones" class="boton-icono">
          <AppIcon name="campana" color="blanco" :size="22" />
        </button>
        <img :src="fotoLaura" alt="" class="avatar-header">
      </div>
    </div>

    <div class="app-contenido">
      <div role="tablist" aria-label="Filtrar trabajos" class="pestanas">
        <button type="button" role="tab" aria-selected="true" class="pestana pestana-activa">En proceso <span class="pestana-contador">2</span></button>
        <button type="button" role="tab" aria-selected="false" class="pestana">Finalizados <span class="pestana-contador">1</span></button>
      </div>

      <div class="tarjetas">
        <div class="tarjeta">
          <div class="tarjeta-cabecera">
            <span class="rubro-icono"><AppIcon name="plomeria" color="azul" :size="20" /></span>
            <div class="relleno">
              <p class="tarjeta-titulo">Pérdida de agua bajo la pileta</p>
              <p class="tarjeta-detalle">Plomero · Caballito · <span class="sin-corte">hace 1 d</span></p>
            </div>
            <span class="estado estado-amarillo">Para confirmar</span>
          </div>
          <div class="persona">
            <img :src="fotoJuan" alt="" class="avatar">
            <div class="relleno">
              <p class="persona-nombre">Juan Pérez</p>
              <p class="persona-detalle"><AppIcon name="estrella-llena" color="amarillo" :size="12" class="estrella" /> 4.8 · Profesional</p>
            </div>
            <div class="monto">
              <p class="monto-valor">$&nbsp;18.000</p>
              <p class="garantia"><AppIcon name="escudo" color="azul-medio" :size="12" /> En garantía</p>
            </div>
          </div>
          <div>
            <div role="progressbar" aria-valuenow="3" aria-valuemin="1" aria-valuemax="4" aria-valuetext="Paso 3 de 4: El profesional terminó el trabajo" class="progreso">
              <span class="progreso-paso progreso-paso-hecho"></span>
              <span class="progreso-paso progreso-paso-hecho"></span>
              <span class="progreso-paso progreso-paso-hecho"></span>
              <span class="progreso-paso"></span>
            </div>
            <p class="progreso-texto">Paso 3 de 4 · El profesional terminó el trabajo</p>
          </div>
          <div class="aviso aviso-amarillo">
            <AppIcon name="check-circulo" color="dark" :size="16" class="aviso-icono" />
            <p class="aviso-texto">Juan terminó. Revisá el trabajo y confirmá.</p>
            <a href="#" class="aviso-boton aviso-boton-amarillo">Confirmar</a>
          </div>
          <div class="acciones">
            <a href="#" class="accion"><AppIcon name="chat" color="azul-medio" :size="14" /> Ir al chat</a>
            <button type="button" class="accion"><AppIcon name="mas-opciones" color="azul-medio" :size="14" /> Más opciones</button>
          </div>
        </div>

        <div class="tarjeta">
          <div class="tarjeta-cabecera">
            <span class="rubro-icono"><AppIcon name="carpinteria" color="azul" :size="20" /></span>
            <div class="relleno">
              <p class="tarjeta-titulo">Arreglo de puerta del placard</p>
              <p class="tarjeta-detalle">Carpintero · Caballito · <span class="sin-corte">hace 2 d</span></p>
            </div>
            <span class="estado estado-azul">En proceso</span>
          </div>
          <div class="persona">
            <img :src="fotoRoberto" alt="" class="avatar">
            <div class="relleno">
              <p class="persona-nombre">Roberto Fernández</p>
              <p class="persona-detalle">Profesional</p>
            </div>
            <div class="monto">
              <p class="monto-valor">$&nbsp;25.000</p>
              <p class="garantia"><AppIcon name="escudo" color="azul-medio" :size="12" /> En garantía</p>
            </div>
          </div>
          <div>
            <div role="progressbar" aria-valuenow="3" aria-valuemin="1" aria-valuemax="4" aria-valuetext="Paso 3 de 4: Trabajo en proceso" class="progreso">
              <span class="progreso-paso progreso-paso-hecho"></span>
              <span class="progreso-paso progreso-paso-hecho"></span>
              <span class="progreso-paso progreso-paso-hecho"></span>
              <span class="progreso-paso"></span>
            </div>
            <p class="progreso-texto">Paso 3 de 4 · Trabajo en proceso</p>
          </div>
          <div class="aviso aviso-gris">
            <AppIcon name="reloj" color="azul-medio-dark" :size="16" class="aviso-icono" />
            <p class="aviso-texto">Esperando que Roberto finalice el trabajo</p>
          </div>
          <div class="acciones">
            <a href="#" class="accion"><AppIcon name="chat" color="azul-medio" :size="14" /> Ir al chat</a>
            <button type="button" class="accion"><AppIcon name="mas-opciones" color="azul-medio" :size="14" /> Más opciones</button>
          </div>
        </div>
      </div>
    </div>

    <div aria-label="Navegación principal" class="app-nav">
      <a href="#" class="nav-item">
        <span class="nav-icono"><AppIcon name="menu" color="blanco" :size="22" /></span>
        <span class="nav-texto">Solicitudes</span>
      </a>
      <a href="#" aria-current="page" class="nav-item nav-item-activo">
        <span class="nav-icono"><AppIcon name="reloj" color="dark" :size="22" /></span>
        <span class="nav-texto">En curso</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-icono"><AppIcon name="buscar" color="blanco" :size="22" /></span>
        <span class="nav-texto">Buscar</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-icono"><AppIcon name="chat" color="blanco" :size="22" /></span>
        <span class="nav-texto">Chat</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-icono"><AppIcon name="perfil" color="blanco" :size="22" /></span>
        <span class="nav-texto">Perfil</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import AppIcon from '../AppIcon.vue'
import logo from '../../assets/imgs/logo/logo-zapp.svg'
// Fotos de las personas de ejemplo: Laura (clienta, también en el testimonio), Juan (plomero)
// y Roberto (carpintero)
import fotoLaura from '../../assets/imgs/personas/laura.jpg'
import fotoJuan from '../../assets/imgs/personas/juan.jpg'
import fotoRoberto from '../../assets/imgs/personas/roberto.jpg'
</script>

<style scoped src="./pantalla-app.css"></style>
