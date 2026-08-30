# 🚀 RemoteMatch AI — Agregador de Vagas Remotas & Gerador de Currículos ATS com IA

> **Criado por [Mauricio Prestes Grigol](https://calcforgetools.com)**  
> *Desenvolvedor Full-Stack Sênior & Especialista em IA Aplicada*

---

## 📌 Sobre o Projeto

O **RemoteMatch AI** é uma plataforma moderna desenvolvida em **Next.js 14 (App Router)** que consome em tempo real centenas de vagas remotas de tecnologia no Brasil diretamente dos principais repositórios do ecossistema GitHub (`frontendbr/vagas`, `backend-br/vagas`, `react-brasil/vagas`, `remotejobsbr/trabalho-remoto-vagas`, etc.).

O sistema calcula automaticamente a **compatibilidade técnica (Match %)** com o perfil do candidato e disponibiliza um **Agente de IA** que gera instantaneamente um **currículo personalizado em formato ATS (1 Página A4)**, cartas de apresentação customizadas, e-mails de abordagem e dicas para entrevistas técnicas.

---

## 🌟 Principais Funcionalidades

1. **Agregação em Tempo Real de Vagas do GitHub**:
   - Integração com repositórios de vagas do Brasil via GitHub API com parsing de salário, moeda, regime (PJ/CLT/Internacional), senioridade e tags de tecnologia.
2. **Motor de Match Inteligente**:
   - Algoritmo ponderado (Stack 60%, Senioridade 20%, Cargo 20%) com cálculo de compatibilidade, identificação de skills em comum e lacunas de conhecimento.
3. **Agente de IA para Personalização de Currículos (ATS)**:
   - Geração de currículo customizado no padrão STAR (Situação, Tarefa, Ação, Resultado) calibrado para passar em filtros automáticos ATS.
4. **Área de Currículo Padrão (Master CV) & Rota Pública Isolada**:
   - Rota `/curriculo` (ou `/cv`) pública, sem menus internos, pronta para envio a recrutadores com botão de WhatsApp direto e exportação em **exata 1 página A4 (PDF)**.
5. **Personalizador de Vagas Externas (LinkedIn, Gupy, Sites)**:
   - Cole a descrição ou link de qualquer vaga externa para a IA analisar os requisitos e gerar o currículo correspondente.
6. **Rastreador de Candidaturas (Application Tracker)**:
   - Funil visual de acompanhamento (`Gerado`, `Candidatado`, `Em Análise`, `Entrevista`, `Oferta`).
7. **Proteção por Senha para Deploy na Vercel**:
   - Middleware global de autenticação via variável de ambiente `APP_PASSWORD`. As rotas privadas ficam bloqueadas com tela de login, enquanto a rota do currículo público `/curriculo` permanece acessível a recrutadores.

---

## 🛠️ Stack Tecnológica

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router, Server Actions, Dynamic API Routes)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS & Lucide Icons
- **Estado & Armazenamento:** React Hooks & LocalStorage sincronizado
- **IA & NLP:** Motor de matching inteligente + integração com LLMs (Gemini / Whisper)
- **Deploy:** Otimizado para [Vercel](https://vercel.com/)

---

## 🚀 Como Executar Localmente

### 1. Clonar o repositório:
```bash
git clone https://github.com/Mauthope/remote-match-ai.git
cd remote-match-ai
```

### 2. Instalar as dependências:
```bash
npm install
```

### 3. Configurar as variáveis de ambiente:
Crie um arquivo `.env.local` na raiz do projeto:
```env
# Senha de proteção do aplicativo
APP_PASSWORD=admin123
```

### 4. Iniciar o servidor de desenvolvimento:
```bash
npm run dev
```
Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## ☁️ Publicação na Vercel

1. Importe o repositório na [Vercel](https://vercel.com/).
2. Em **Project Settings** > **Environment Variables**, adicione:
   - `APP_PASSWORD`: Sua senha secreta para desbloquear o sistema privado.
3. Faça o Deploy!
   - Seu currículo público estará acessível em: `https://seu-projeto.vercel.app/curriculo`
   - O painel privado de vagas estará protegido por senha em: `https://seu-projeto.vercel.app/`

---

## 👤 Autor

**Mauricio Prestes Grigol**  
- **Website & Ecossistema:** [calcforgetools.com](https://calcforgetools.com)
- **GitHub:** [@Mauthope](https://github.com/Mauthope)
- **E-mail:** `mauricioprestesgrigol@gmail.com`
- **WhatsApp:** `+55 (49) 98897-1962`
