/**
 * Configuración para AWS Amplify Hosting: el frontend es un sitio estático en Amplify y llama
 * directamente al backend publicado en Render (CORS permitido en el backend para *.amplifyapp.com).
 * La URL se puede cambiar en el build con la variable API_URL (ver scripts/set-api-url.mjs).
 */
export const environment = {
  production: true,
  apiUrl: 'https://strattonapp-back.onrender.com/api',
  /** El backend gratuito de Render se duerme: se muestra la pantalla de espera mientras despierta. */
  servidorGratuito: true,
};
