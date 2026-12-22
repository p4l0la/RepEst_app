import { env } from './config/env.js';
import { createApp } from './app.js';

const app = createApp();

app.listen(env.PORT, () => {
  console.log(`[IREMUJER Backend] Servidor escuchando en http://localhost:${env.PORT}`);
  console.log(`[IREMUJER Backend] CORS permitido para: ${env.FRONTEND_URL}`);
});
