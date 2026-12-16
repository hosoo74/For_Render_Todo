const path = require('node:path');
const fs = require('node:fs');

const envFile = path.join(__dirname, '..', '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

const { readConfig, createFactories } = require('./supabase');
const { createApp } = require('./app');

let config;
try {
  config = readConfig();
} catch (e) {
  console.error('\n[설정 오류] ' + e.message + '\n');
  process.exit(1);
}

const app = createApp({ ...createFactories(config), config });
const PORT = Number(process.env.PORT) || 3000;
// 0.0.0.0: 클라우드(Render 등)에서 외부 요청을 받으려면 모든 인터페이스에서 대기해야 한다.
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Todo app: listening on 0.0.0.0:${PORT}  (DB: Supabase ${new URL(config.url).host})`);
});
