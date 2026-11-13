<template>
  <!-- Profesional · "Inicio" sin el aviso de completar perfil, copiada del diseño de la app -->
  <div class="pantalla">
    <div class="app-header">
      <img :src="logo" alt="Zapp" class="app-header-logo">
      <div class="app-header-acciones">
        <span class="plan-chip">Gratis</span>
        <button type="button" aria-label="Notificaciones" class="boton-icono">
          <AppIcon name="campana" color="blanco" :size="22" />
        </button>
        <img :src="fotoJuan" alt="" class="avatar-header">
      </div>
    </div>

    <div class="app-contenido">
      <div class="directas">
        <p class="directas-titulo">Solicitudes directas para vos · 1</p>
        <div class="tarjetas">
          <div class="tarjeta">
            <div class="tarjeta-cabecera">
              <span class="rubro-icono"><AppIcon name="plomeria" color="azul" :size="20" /></span>
              <div class="relleno">
                <p class="tarjeta-titulo">Revisar pérdida en el inodoro</p>
                <p class="tarjeta-detalle">Plomero · <span class="sin-corte">hace 20 min</span> · <span class="urgencia urgencia-semana">Esta semana</span></p>
              </div>
              <span class="estado estado-terracota">Directa</span>
            </div>
            <div class="persona">
              <img :src="fotoLaura" alt="" class="avatar">
              <div class="relleno">
                <p class="persona-nombre">Laura Méndez</p>
                <p class="persona-detalle"><AppIcon name="estrella-llena" color="amarillo" :size="12" class="estrella" /> 4.9 · Cliente</p>
              </div>
            </div>
            <div class="aviso aviso-terracota">
              <AppIcon name="enviar" color="terracota" :size="16" class="aviso-icono" />
              <p class="aviso-texto">Laura te pidió un presupuesto</p>
              <a href="#" class="aviso-boton aviso-boton-terracota">Responder</a>
            </div>
          </div>
        </div>
      </div>

      <div class="filtros">
        <button type="button" aria-pressed="false" class="filtro">Urgentes</button>
        <button type="button" aria-pressed="true" class="filtro filtro-activo">Cerca de mí</button>
        <button type="button" class="boton-filtros"><AppIcon name="filtros" color="dark" :size="16" /> Filtros</button>
      </div>

      <div class="tarjetas">
        <div class="tarjeta">
          <div class="tarjeta-cabecera">
            <span class="rubro-icono"><AppIcon name="plomeria" color="azul" :size="20" /></span>
            <div class="relleno">
              <p class="tarjeta-titulo">Cambio de canilla monocomando en baño</p>
              <p class="tarjeta-detalle">Plomero · Almagro · <span class="sin-corte">a 1,8 km</span> · <span class="sin-corte">hace 35 min</span> · <span class="urgencia urgencia-urgente">Urgente</span></p>
            </div>
            <span class="estado estado-azul">Nuevo</span>
          </div>
          <div class="persona">
            <img :src="fotoMartin" alt="" class="avatar">
            <div class="relleno">
              <p class="persona-nombre">Martín Sosa</p>
              <p class="persona-detalle"><AppIcon name="estrella-llena" color="amarillo" :size="12" class="estrella" /> 4.7 · Cliente</p>
            </div>
          </div>
          <div class="aviso aviso-azul">
            <AppIcon name="enviar" color="azul" :size="16" class="aviso-icono" />
            <p class="aviso-texto">Sé el primero en presupuestar</p>
            <a href="#" class="aviso-boton aviso-boton-azul">Presupuestar</a>
          </div>
        </div>

        <div class="tarjeta">
          <div class="tarjeta-cabecera">
            <span class="rubro-icono"><AppIcon name="plomeria" color="azul" :size="20" /></span>
            <div class="relleno">
              <p class="tarjeta-titulo">Destapar cañería de la cocina</p>
              <p class="tarjeta-detalle">Plomero · Caballito · <span class="sin-corte">a 0,9 km</span> · <span class="sin-corte">hace 2 h</span> · <span class="urgencia urgencia-semana">Esta semana</span></p>
            </div>
            <span class="estado estado-gris">2 presupuestos</span>
          </div>
          <div class="persona">
            <img :src="fotoSofia" alt="" class="avatar">
            <div class="relleno">
              <p class="persona-nombre">Sofía Acosta</p>
              <p class="persona-detalle">Cliente</p>
            </div>
          </div>
          <div class="aviso aviso-azul">
            <AppIcon name="enviar" color="azul" :size="16" class="aviso-icono" />
            <p class="aviso-texto">Mandá tu presupuesto y diferenciate</p>
            <a href="#" class="aviso-boton aviso-boton-azul">Presupuestar</a>
          </div>
        </div>

        <div class="tarjeta">
          <div class="tarjeta-cabecera">
            <span class="rubro-icono"><AppIcon name="plomeria" color="azul" :size="20" /></span>
            <div class="relleno">
              <p class="tarjeta-titulo">Instalar termotanque eléctrico</p>
              <p class="tarjeta-detalle">Plomero · Boedo · <span class="sin-corte">a 3,2 km</span> · <span class="sin-corte">hace 5 h</span> · <span class="urgencia urgencia-sin-apuro">Sin urgencia</span></p>
            </div>
            <span class="estado estado-gris">1 presupuesto</span>
          </div>
          <div class="persona">
            <span class="avatar avatar-inicial">C</span>
            <div class="relleno">
              <p class="persona-nombre">Carolina Ruiz</p>
              <p class="persona-detalle"><AppIcon name="estrella-llena" color="amarillo" :size="12" class="estrella" /> 5.0 · Cliente</p>
            </div>
          </div>
          <div class="aviso aviso-azul">
            <AppIcon name="enviar" color="azul" :size="16" class="aviso-icono" />
            <p class="aviso-texto">Mandá tu presupuesto y diferenciate</p>
            <a href="#" class="aviso-boton aviso-boton-azul">Presupuestar</a>
          </div>
        </div>
      </div>
    </div>

    <div aria-label="Navegación principal" class="app-nav">
      <a href="#" aria-current="page" class="nav-item nav-item-activo">
        <span class="nav-icono"><AppIcon name="inicio" color="dark" :size="22" /></span>
        <span class="nav-texto">Inicio</span>
      </a>
      <a href="#" class="nav-item">
        <span class="nav-icono"><AppIcon name="presupuestos" color="blanco" :size="22" /></span>
        <span class="nav-texto">Presupuestos</span>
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
// Fotos de las personas de ejemplo: Juan (el plomero que usa la app, también en el testimonio)
// y sus clientes Laura, Martín y Sofía. Carolina no tiene foto, como pasa en la app.
import fotoLaura from '../../assets/imgs/personas/laura.jpg'
import fotoJuan from '../../assets/imgs/personas/juan.jpg'
import fotoMartin from '../../assets/imgs/personas/martin.jpg'
import fotoSofia from '../../assets/imgs/personas/sofia.jpg'
</script>

<style scoped src="./pantalla-app.css"></style>
