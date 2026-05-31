/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colores de NTC Connection
        ntc: {
          dark: '#0f172a',      // Sidebar, headers
          primary: '#1e40af',   // Botones principales
          secondary: '#3b82f6', // Acentos, hover
          light: '#f8fafc',   // Fondos
          success: '#10b981',  // Completado, éxito
          warning: '#f59e0b',  // Alertas, pendiente
          danger: '#ef4444',   // Urgente, cancelado
        },
        // Estados de visita
        estado: {
          pendiente: '#9ca3af',
          asignada: '#3b82f6',
          en_camino: '#f59e0b',
          en_sitio: '#8b5cf6',
          completada: '#10b981',
          cancelada: '#ef4444',
        }
      },
    },
  },
  plugins: [],
}