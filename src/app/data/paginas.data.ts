import { Pagina } from '../interfaces/pagina.interface';

export const PAGINAS: Pagina[] = [
  {
    id: 1,
    titulo: 'Ingreso',
    descripcion: 'Para continuar, deberás iniciar sesión, si no tienes una, puedes crear una cuenta',
    requiereLogin: false,
    ruta: '/login'
  },
  {
    id: 2,
    titulo: 'Registro',
    descripcion: 'Hola!, aquí podrás registrar tu cuenta',
    requiereLogin: false,
    ruta: '/register'
  },
  {
    id: 3,
    titulo: 'Recuperacion',
    descripcion: 'Algo salió mal?, Olvidaste tu contraseña?, Puedes ingresar tu correo para que te ayudemos a recuperar tu cuenta <3',
    requiereLogin: false,
    ruta: '/recover'
  },
  {
    id: 4,
    titulo: 'Inicio',
    descripcion: 'Aquí podrás encontrar los ultimos elementos cargados por la comunidad',
    requiereLogin: true,
    ruta: '/principal'
  },
  {
    id: 5,
    titulo: 'Tutoriales',
    descripcion: 'Hola! aquí encontraras tutoriales hechos por la comunidad',
    requiereLogin: true,
    ruta: '/tutorials'
  },
  {
    id: 6,
    titulo: 'Assets',
    descripcion: 'Elementos de libre uso para tus proyectos',
    requiereLogin: true,
    ruta: '/assets'
  },
  {
    id: 7,
    titulo: 'Proyectos',
    descripcion: 'Hola!, Aquí verás en lo que está trabajando la comunidad',
    requiereLogin: true,
    ruta: '/projects'
  },
  {
    id: 8,
    titulo: 'Eventos',
    descripcion: 'Diversos eventos anunciados en la plataforma',
    requiereLogin: true,
    ruta: '/events'
  },
  {
    id: 9,
    titulo: 'Compartir',
    descripcion: 'Aquí podrás compartir elementos con la comunidad de Bedroom Gamedev',
    requiereLogin: true,
    ruta: '/share'
  },
  {
    id: 10,
    titulo: 'Configuración',
    descripcion: 'Aquí encontrarás las diferentes configuraciónes de tu cuenta y contenido',
    requiereLogin: true,
    ruta: '/settings'
  },
  {
    id: 11,
    titulo: 'Cerrar Sesión',
    descripcion: '',
    requiereLogin: true,
    ruta: '/login'
  },
];