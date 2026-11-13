// Textos de la landing según el público elegido arriba ("Para clientes" /
// "Para profesionales"). Cada sección toma su parte de acá, así el cambio de
// público y los textos viven en un solo lugar.
import { markRaw } from 'vue'
import { LINKS } from './config'
import PantallaClienteVue from './components/pantallas/PantallaCliente.vue'
import PantallaProfesionalVue from './components/pantallas/PantallaProfesional.vue'
import fotoLaura from './assets/imgs/personas/laura.jpg'
import fotoJuan from './assets/imgs/personas/juan.jpg'

// Pantallas del celular (componentes, no se vuelven reactivos)
const PantallaCliente = markRaw(PantallaClienteVue)
const PantallaProfesional = markRaw(PantallaProfesionalVue)

export const CONTENT = {
  clientes: {
    header: { cta: 'Publicar trabajo', href: LINKS.publicar },

    hero: {
      chip: 'Marketplace de oficios',
      title: ['El profesional que necesitás,', 'a un toque', 'de distancia'],
      desc: 'Publicá tu trabajo gratis en Zapp y recibí presupuestos de profesionales verificados de tu zona. Compará, elegí y coordiná todo desde la app.',
      primary: { label: 'Publicar un trabajo gratis', href: LINKS.publicar },
      secondary: { label: 'Ver cómo funciona', href: '#como-funciona' },
      stats: [
        { value: '+50.000', label: 'trabajos resueltos' },
        { value: '4.8 ★', label: 'calificación' },
        { value: '100%', label: 'pago protegido' },
      ],
      screen: PantallaCliente,
      screenAlt: 'Pantalla "En curso" de la app de Zapp con un trabajo de plomería en proceso',
      badges: [
        { icon: 'escudo', tone: 'azul', title: 'Pago protegido', text: 'Se libera al terminar' },
        { icon: 'estrella', tone: 'terracota', title: '4.8 ★ promedio', text: 'Profesionales reales' },
      ],
    },

    how: {
      title: 'Contratar nunca fue tan simple',
      subtitle: 'De un problema a un profesional confiable en tres pasos, sin llamados ni vueltas.',
      steps: [
        { title: 'Publicá tu trabajo', desc: 'Contá tu inconveniente en un solo formulario. Sumá fotos y la urgencia. Es gratis.' },
        { title: 'Recibí presupuestos', desc: 'Profesionales verificados de tu zona te cotizan. Compará precio, distancia y reseñas.' },
        { title: 'Elegí y coordiná', desc: 'Aceptá el que más te convenza, chateá y pagá seguro. El dinero se libera al terminar.' },
      ],
    },

    categories: {
      title: 'Sea lo que sea, hay alguien que lo resuelve',
    },

    guarantees: {
      title: 'Contratá con tranquilidad',
      subtitle: 'Pensado para que sepas con quién tratás y tu plata esté siempre protegida.',
      items: [
        { icon: 'escudo', tone: 'azul', title: 'Pago en garantía', desc: 'Tu dinero queda retenido y se libera recién cuando confirmás que el trabajo está terminado.' },
        { icon: 'verificado', tone: 'terracota', title: 'Profesionales verificados', desc: 'Matrícula, identidad y reseñas reales de otros clientes. Sabés con quién tratás antes de contratar.' },
        { icon: 'estrella', tone: 'azul', title: 'Calificaciones reales', desc: 'Solo califica quien contrató. Nada de reseñas infladas: el puntaje refleja trabajos hechos.' },
        { icon: 'ubicacion', tone: 'terracota', title: 'Profesionales de tu zona', desc: 'Encontrá quien está cerca y puede llegar rápido, incluso para urgencias.' },
      ],
    },

    testimonial: {
      quote: 'Publiqué a la mañana y para el mediodía tenía tres presupuestos. El plomero llegó el mismo día y pagué tranquila desde la app.',
      name: 'Laura Méndez',
      meta: 'Cliente · Caballito, CABA',
      photo: fotoLaura,
    },

    cta: {
      title: '¿Tenés un problema en casa?',
      text: 'Publicalo gratis y recibí presupuestos hoy mismo. Sin compromiso.',
      button: { label: 'Publicar un trabajo', href: LINKS.publicar },
    },
  },

  profesionales: {
    header: { cta: 'Crear mi perfil', href: LINKS.crearPerfil },

    hero: {
      chip: 'Para profesionales de oficios',
      title: ['Más trabajos en tu zona,', 'sin salir', 'a buscarlos'],
      desc: 'Recibí pedidos de clientes cerca tuyo, mandá presupuestos desde el celular y cobrá seguro cuando terminás. Empezar es gratis.',
      primary: { label: 'Crear mi perfil gratis', href: LINKS.crearPerfil },
      secondary: { label: 'Ver cómo funciona', href: '#como-funciona' },
      stats: [
        { value: 'Gratis', label: 'para empezar', palabra: true },
        { value: '10%', label: 'de comisión' },
        { value: '100%', label: 'cobro asegurado' },
      ],
      screen: PantallaProfesional,
      screenAlt: 'Pantalla de inicio de la app de Zapp para profesionales con trabajos disponibles',
      badges: [
        { icon: 'billetera', tone: 'azul', title: 'Cobro asegurado', text: 'El cliente paga antes' },
        { icon: 'ubicacion', tone: 'terracota', title: 'Pedidos cerca', text: 'Trabajos de tu zona' },
      ],
    },

    how: {
      title: 'Conseguir clientes nunca fue tan simple',
      subtitle: 'De una solicitud a un trabajo cobrado en tres pasos, sin intermediarios ni vueltas.',
      steps: [
        { title: 'Armá tu perfil', desc: 'Elegí tus rubros, sumá fotos de tus trabajos y tu matrícula para verificarte.' },
        { title: 'Mandá presupuestos', desc: 'Mirá los pedidos de tu zona y cotizá desde la app. También te pueden pedir presupuesto directo.' },
        { title: 'Trabajá y cobrá', desc: 'El cliente paga antes de empezar y el dinero queda en garantía. Lo cobrás al terminar.' },
      ],
    },

    categories: {
      title: 'Elegí tus rubros y recibí pedidos de lo tuyo',
    },

    guarantees: {
      title: 'Trabajá con respaldo',
      subtitle: 'Pensado para que te concentres en el trabajo y cobres siempre lo acordado.',
      items: [
        { icon: 'billetera', tone: 'azul', title: 'Cobro asegurado', desc: 'El cliente paga antes de que empieces. El dinero queda en garantía y se libera al terminar el trabajo.' },
        { icon: 'verificado', tone: 'terracota', title: 'Perfil verificado', desc: 'Tu matrícula y tus acreditaciones a la vista. Los clientes te eligen con confianza.' },
        { icon: 'estrella', tone: 'azul', title: 'Reseñas que suman', desc: 'Cada trabajo terminado suma calificaciones reales a tu perfil.' },
        { icon: 'ubicacion', tone: 'terracota', title: 'Pedidos cerca tuyo', desc: 'Recibís solicitudes de tu zona, para moverte menos y trabajar más.' },
      ],
    },

    testimonial: {
      quote: 'Antes dependía del boca a boca. Ahora me llegan pedidos de la zona todas las semanas y cobro sin tener que perseguir a nadie.',
      name: 'Juan Pérez',
      meta: 'Plomero · Caballito, CABA',
      photo: fotoJuan,
    },

    cta: {
      title: '¿Querés sumar clientes?',
      text: 'Creá tu perfil gratis y empezá a recibir pedidos de tu zona.',
      button: { label: 'Crear mi perfil', href: LINKS.crearPerfil },
    },
  },
}

// Iguales para los dos públicos
// Números de la franja azul: coherentes con los de arriba (+50.000 trabajos, 4.8 de calificación)
export const STATS = [
  { value: '+30.000', label: 'usuarios activos' },
  { value: '+3.000', label: 'profesionales verificados' },
  { value: '+45.000', label: 'descargas de la aplicación' },
  { value: '24 hs', label: 'tiempo medio de respuesta' },
]

export const CATEGORIES = [
  { icon: 'plomeria', label: 'Plomería' },
  { icon: 'electricidad', label: 'Electricidad' },
  { icon: 'carpinteria', label: 'Carpintería' },
  { icon: 'pintura', label: 'Pintura' },
  { icon: 'gas', label: 'Gas' },
  { icon: 'albanileria', label: 'Albañilería' },
  { icon: 'cerrajeria', label: 'Cerrajería' },
  { icon: 'jardineria', label: 'Jardinería' },
]
