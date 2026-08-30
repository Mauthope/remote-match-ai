import { UserProfile } from './types';

export function printResumeDocument(profile: UserProfile) {
  const printWindow = window.open('', '_blank', 'width=950,height=1200');
  if (!printWindow) {
    window.print();
    return;
  }

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Curriculo - ${profile.fullName}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 12mm 10mm 12mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    html, body {
      background-color: #ffffff !important;
      color: #0f172a !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 12px;
      line-height: 1.45;
      padding: 0;
      margin: 0;
      height: 100%;
    }

    .cv-page {
      width: 100%;
      min-height: 275mm;
      max-height: 277mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #ffffff;
    }

    /* HEADER */
    .cv-header {
      border-bottom: 2.5px solid #0f172a;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }

    .cv-header-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
    }

    .cv-name {
      font-size: 26px;
      font-weight: 900;
      color: #0f172a;
      text-transform: uppercase;
      letter-spacing: -0.5px;
      line-height: 1.1;
    }

    .cv-headline {
      font-size: 12px;
      font-weight: 800;
      color: #047857;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .cv-contacts {
      display: flex;
      flex-wrap: wrap;
      gap: 5px 10px;
      font-size: 11.5px;
      color: #334155;
      margin-top: 6px;
      font-weight: 500;
    }

    .cv-contacts a {
      color: #047857;
      text-decoration: none;
      font-weight: 700;
    }

    .cv-dot {
      color: #94a3b8;
    }

    /* SECTIONS */
    .cv-section {
      margin-bottom: 12px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .cv-section-title {
      font-size: 12.5px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #0f172a;
      border-bottom: 1.5px solid #cbd5e1;
      padding-bottom: 3px;
      margin-bottom: 6px;
    }

    .cv-text {
      font-size: 12px;
      color: #1e293b;
      line-height: 1.5;
      text-align: justify;
    }

    /* SKILLS */
    .cv-skills-grid {
      display: flex;
      flex-direction: column;
      gap: 5px;
      font-size: 11.5px;
      color: #1e293b;
      line-height: 1.45;
    }

    .cv-skills-grid strong {
      color: #0f172a;
      font-weight: 800;
    }

    /* EXPERIENCES */
    .cv-exp-item {
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .cv-exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }

    .cv-exp-role {
      font-size: 12.5px;
      font-weight: 800;
      color: #0f172a;
    }

    .cv-exp-company {
      font-weight: 700;
      color: #047857;
    }

    .cv-exp-date {
      font-size: 11px;
      font-weight: 600;
      color: #475569;
    }

    .cv-exp-desc {
      font-size: 11.5px;
      color: #334155;
      margin-top: 2px;
      margin-bottom: 3px;
      line-height: 1.4;
    }

    .cv-bullets {
      padding-left: 16px;
      margin: 0;
    }

    .cv-bullets li {
      font-size: 11.5px;
      color: #1e293b;
      line-height: 1.4;
      margin-bottom: 2px;
    }

    /* TWO COLUMNS BOTTOM */
    .cv-grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      padding-top: 6px;
      border-top: 1.5px solid #cbd5e1;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .cv-edu-item {
      margin-bottom: 5px;
    }

    .cv-edu-title {
      font-size: 11.5px;
      font-weight: 700;
      color: #0f172a;
    }

    .cv-edu-sub {
      font-size: 10.5px;
      color: #475569;
    }

    .cv-info-row {
      font-size: 11.5px;
      color: #1e293b;
      margin-bottom: 3px;
    }
  </style>
</head>
<body>
  <div class="cv-page">
    <div>
      <!-- Header -->
      <div class="cv-header">
        <div class="cv-header-top">
          <h1 class="cv-name">${profile.fullName}</h1>
          <span class="cv-headline">${profile.headline.split('|')[0].trim()}</span>
        </div>
        <div class="cv-contacts">
          <span>${profile.email}</span>
          <span class="cv-dot">•</span>
          <span>${profile.phone}</span>
          <span class="cv-dot">•</span>
          <span>${profile.location}</span>
          <span class="cv-dot">•</span>
          <a href="https://calcforgetools.com" target="_blank">Akiom.ai</a>
          <span class="cv-dot">•</span>
          <a href="${profile.website || 'https://calcforgetools.com'}" target="_blank">calcforgetools.com</a>
          ${profile.github ? `<span class="cv-dot">•</span><a href="${profile.github}" target="_blank">GitHub: Mauthope</a>` : ''}
        </div>
      </div>

      <!-- 1. Resumo Profissional -->
      <div class="cv-section">
        <div class="cv-section-title">Resumo Profissional</div>
        <p class="cv-text">${profile.summary}</p>
      </div>

      <!-- 2. Competências Técnicas -->
      <div class="cv-section">
        <div class="cv-section-title">Competências Técnicas &amp; Tecnologias</div>
        <div class="cv-skills-grid">
          <p><strong>Inteligência Artificial &amp; Automação:</strong> Akiom.ai (Agentes Autônomos), Engenharia de Prompts (Gemini / Whisper / OpenAI), Transcrição de Voz, Webhooks da Meta WhatsApp Cloud API (HMAC SHA-256), Asaas Payment Gateway.</p>
          <p><strong>Desenvolvimento Full-Stack:</strong> Next.js (App Router, Server Actions), React, TypeScript, Tailwind CSS, Node.js, Python, Supabase (PostgreSQL, RLS, Realtime), REST APIs, Docker, Git &amp; GitHub Actions, Vercel.</p>
          <p><strong>Engenharia &amp; Metodologias Lean:</strong> LeanFlow (Custo Evitado), Lean Manufacturing, Kaizen, 5S, Mapeamento de Fluxo de Valor (VSM), OEE e Cronoanálise de Processos.</p>
        </div>
      </div>

      <!-- 3. Experiência Profissional -->
      <div class="cv-section">
        <div class="cv-section-title">Experiência Profissional &amp; Principais Projetos</div>
        ${profile.experiences.slice(0, 3).map(exp => `
          <div class="cv-exp-item">
            <div class="cv-exp-header">
              <span class="cv-exp-role">${exp.position} <span class="cv-exp-company">— ${exp.company}</span></span>
              <span class="cv-exp-date">${exp.startDate} – ${exp.endDate}</span>
            </div>
            <p class="cv-exp-desc">${exp.description}</p>
            <ul class="cv-bullets">
              ${exp.highlights.slice(0, 2).map(h => `<li>${h}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- 4. Formação Acadêmica & Idiomas (Bottom Aligned) -->
    <div class="cv-grid-2">
      <div>
        <div class="cv-section-title">Formação Acadêmica</div>
        <div class="cv-edu-item">
          <p class="cv-edu-title">Pós-Graduação em Engenharia de Segurança do Trabalho</p>
          <p class="cv-edu-sub">Especialização Concluída</p>
        </div>
        <div class="cv-edu-item">
          <p class="cv-edu-title">Bacharelado em Engenharia Bioenergética</p>
          <p class="cv-edu-sub">Graduação Concluída</p>
        </div>
        <div class="cv-edu-item">
          <p class="cv-edu-title">Desenvolvimento Full-Stack &amp; IA Aplicada</p>
          <p class="cv-edu-sub">Competência prática e autodidata com produtos em produção</p>
        </div>
      </div>

      <div>
        <div class="cv-section-title">Idiomas &amp; Informações</div>
        <p class="cv-info-row"><strong>Português:</strong> Nativo</p>
        <p class="cv-info-row"><strong>Inglês:</strong> Básico (Leitura técnica)</p>
        <p class="cv-info-row"><strong>Akiom.ai:</strong> Plataforma autônoma de IA via WhatsApp</p>
        <p class="cv-info-row"><strong>LeanFlow:</strong> Sistema Lean &amp; Custo Evitado (Em Dev)</p>
        <p class="cv-info-row"><strong>CalcForgeTools:</strong> calcforgetools.com</p>
      </div>
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 200);
    };
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}
