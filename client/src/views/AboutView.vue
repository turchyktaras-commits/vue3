<template>
  <div>
    <div class="about-hero">
      <div class="app-logo-big">⏰</div>
      <h1 class="app-name">WakeUp</h1>
      <p class="app-tagline">Розумний будильник для сучасного ритму життя</p>
      <span class="version-badge">v3.0.0</span>
    </div>

    <div class="card" style="margin-bottom:2rem;">
      <p class="section-title">Про додаток</p>
      <p style="font-size:1rem;line-height:1.8;color:var(--text2);margin-bottom:1rem;">
        <strong style="color:var(--text);">WakeUp</strong> — веб-додаток для керування будильниками. Реалізований на основі архітектури клієнт-сервер з використанням <strong style="color:var(--text);">Vue.js 3</strong> на фронтенді та <strong style="color:var(--text);">Node.js + Express</strong> на бекенді.
      </p>
      <p style="font-size:1rem;line-height:1.8;color:var(--text2);">
        Дані зберігаються у базі даних <strong style="color:var(--text);">SQLite</strong>. Взаємодія клієнта з сервером здійснюється через REST API за допомогою бібліотеки <strong style="color:var(--text);">Axios</strong>. Автентифікація реалізована через JWT-токени.
      </p>
    </div>

    <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">Основні можливості</h2>
    <div class="features-grid">
      <div class="feature-card" v-for="f in features" :key="f.icon">
        <div class="feature-icon">{{ f.icon }}</div>
        <div>
          <div class="feature-title">{{ f.title }}</div>
          <div class="feature-desc">{{ f.desc }}</div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:2rem;">
      <p class="section-title">Архітектура</p>
      <div class="info-grid">
        <div><div class="info-item-label">Фронтенд</div><div class="info-item-val">Vue.js 3 + Pinia</div></div>
        <div><div class="info-item-label">Бекенд</div><div class="info-item-val">Node.js + Express</div></div>
        <div><div class="info-item-label">База даних</div><div class="info-item-val">SQLite</div></div>
        <div><div class="info-item-label">Версія</div><div class="info-item-val mono">3.0.0</div></div>
        <div><div class="info-item-label">HTTP клієнт</div><div class="info-item-val">Axios</div></div>
        <div><div class="info-item-label">Авторизація</div><div class="info-item-val">JWT</div></div>
      </div>
      <hr class="divider" />
      <p class="section-title">Технології</p>
      <div class="tech-list">
        <span class="tech-chip" v-for="t in techs" :key="t">{{ t }}</span>
      </div>
    </div>

    <div style="text-align:center;padding:1rem 0;">
      <router-link to="/" class="btn btn-primary" style="font-size:1rem;padding:12px 32px;">Відкрити будильники →</router-link>
    </div>
  </div>
</template>

<script setup>
const features = [
  { icon:'➕', title:'Додавання будильників', desc:'Необмежена кількість із назвою та часом' },
  { icon:'🔁', title:'Повторення', desc:'За конкретними днями тижня або щодня' },
  { icon:'⏸', title:'Пауза та вимкнення', desc:'Перемикання одним натисканням' },
  { icon:'🔔', title:'Push-сповіщення', desc:'Браузерні сповіщення при спрацюванні' },
  { icon:'🗄️', title:'SQLite база даних', desc:'Надійне серверне зберігання даних' },
  { icon:'👤', title:'JWT авторизація', desc:'Безпечна реєстрація та вхід користувачів' },
]
const techs = ['HTML5','CSS3','JavaScript ES6+','Vue.js 3','Pinia','Vue Router','Node.js','Express','SQLite','Axios','JWT','bcrypt']
</script>

<style scoped>
.about-hero { text-align:center; padding:3.5rem 2rem; background:var(--card); border:1px solid var(--border); border-radius:var(--radius); margin-bottom:2rem; position:relative; overflow:hidden; }
.about-hero::before { content:''; position:absolute; inset:0; background:radial-gradient(ellipse at center,rgba(108,99,255,.15) 0%,transparent 70%); pointer-events:none; }
.app-logo-big { width:96px; height:96px; background:linear-gradient(135deg,#6c63ff,#a78bfa); border-radius:24px; display:flex; align-items:center; justify-content:center; font-size:48px; margin:0 auto 1.5rem; box-shadow:0 12px 40px rgba(108,99,255,.35); }
.app-name { font-size:2.5rem; font-weight:700; letter-spacing:-.04em; margin-bottom:.5rem; }
.app-tagline { color:var(--text2); font-size:1.1rem; margin-bottom:1.5rem; }
.version-badge { display:inline-block; background:rgba(108,99,255,.15); color:var(--accent2); border:1px solid rgba(108,99,255,.3); padding:4px 14px; border-radius:20px; font-size:.85rem; font-family:'Space Mono',monospace; }
.features-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:1rem; margin-bottom:2rem; }
.feature-card { background:var(--card); border:1px solid var(--border); border-radius:var(--radius-sm); padding:1.25rem; display:flex; gap:1rem; align-items:flex-start; }
.feature-icon { font-size:1.75rem; flex-shrink:0; width:44px; height:44px; background:var(--bg3); border-radius:10px; display:flex; align-items:center; justify-content:center; }
.feature-title { font-weight:600; font-size:.95rem; margin-bottom:4px; }
.feature-desc { font-size:.85rem; color:var(--text2); line-height:1.5; }
.tech-list { display:flex; flex-wrap:wrap; gap:8px; margin-top:.75rem; }
.tech-chip { background:var(--bg3); border:1px solid var(--border); color:var(--text2); padding:4px 12px; border-radius:20px; font-size:.8rem; font-family:'Space Mono',monospace; }
.info-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
.info-item-label { font-size:.8rem; color:var(--text3); text-transform:uppercase; letter-spacing:.08em; margin-bottom:4px; }
.info-item-val { font-size:.95rem; font-weight:500; }
.section-title { font-size:.8rem; font-weight:600; color:var(--text2); text-transform:uppercase; letter-spacing:.08em; margin-bottom:.75rem; }
@media(max-width:600px){ .features-grid{grid-template-columns:1fr;} .info-grid{grid-template-columns:1fr;} .app-name{font-size:2rem;} }
</style>
