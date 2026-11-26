"use strict";

/* ==========================================================================
   Portal Acadêmico — Universidade Horizonte (DEMONSTRAÇÃO)
   Todos os dados são fictícios. Para trocar os dados do aluno, edite o
   objeto `student` logo abaixo.
   ========================================================================== */

/* ---------- Utilidades ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem("portal:" + key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("portal:" + key, JSON.stringify(value)); } catch { /* armazenamento indisponível */ }
  },
};

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const MONTHS_SHORT = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const fmtDate = (s) => s.split("-").reverse().join("/");
const fmtLong = (s) => parseISO(s).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const TODAY = toISO(new Date());
const daysUntil = (s) => Math.round((parseISO(s) - parseISO(TODAY)) / 86400000);
const money = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const num = (v, d = 1) => (v == null ? "—" : v.toFixed(d).replace(".", ","));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Dados do aluno ---------- */
const AVA_URL = "https://ava.uniube.br";

// Campos vazios ("") aparecem como "Dado não cadastrado" e podem ser
// preenchidos em Meu perfil → Editar dados.
const student = {
  name: "Kaik Vieira Almeida",
  firstName: "Kaik",
  nickname: "KAIK VIEIRA ALMEIDA",
  description: "",
  ra: "1226595",
  cpf: "702.729.906-20",
  rg: "MG-21.982.367",
  birth: "16/11/2006",
  email: "vkaik0504@gmail.com",
  landline: "",
  phone: "(34) 99662-4283",
  whatsapp: "(34) 99662-4283",
  emergency: "",
  photo: "imagens/perfil.jpg",
  address: { street: "Rua Manoel Gomes", number: "471", complement: "", district: "São Jorge", city: "Uberlândia", uf: "MG", cep: "38410-204" },
  course: "Engenharia de Software",
  degree: "Bacharelado",
  modality: "EAD (ensino a distância)",
  polo: "Polo Uberlândia — Centro",
  period: 3,
  totalPeriods: 8,
  entry: "Agosto de 2025 (2025/2)",
  conclusion: "Julho de 2029",
  shift: "Noturno (aulas ao vivo às 19h)",
  coordinator: "Prof.ª Marina Costa",
};
// Dados editados pelo aluno ficam salvos no navegador
// (campos salvos em branco não apagam os dados que já estão no código)
const savedProfile = store.get("profile-v2", {});
Object.keys(savedProfile).forEach((k) => { if (savedProfile[k] === "") delete savedProfile[k]; });
Object.assign(student, savedProfile);
student.photo = store.get("photo", "") || student.photo;

const fullAddress = () => {
  const a = student.address;
  return `${a.street}, ${a.number}${a.complement ? " — " + a.complement : ""} — ${a.district}, ${a.city} — ${a.uf}, CEP ${a.cep}`;
};
// Mostra o valor ou "Dado não cadastrado"
const info = (v) => (v ? esc(v) : `<span class="not-set">Dado não cadastrado</span>`);
// Foto enviada pelo aluno ou avatar com as iniciais
const photoSrc = () => {
  if (student.photo) return student.photo;
  const initials = student.name.split(/\s+/).filter(Boolean).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#4a5262"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Arial,sans-serif" font-size="38" font-weight="700" fill="#ffffff">${initials}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
};

/* ---------- Curso: períodos e disciplinas ---------- */
const S = (name, prof, ch, n1, n2, freq, day) => ({ name, prof, ch, n1, n2, freq, day });
const F = (name, ch) => ({ name, ch });

const periods = [
  { n: 1, term: "2025/2", status: "done", subjects: [
    S("Introdução à Engenharia de Software", "Prof.ª Marina Costa", 60, 7.0, 8.5, 92),
    S("Lógica de Programação", "Prof. André Martins", 80, 9.5, 10.0, 100),
    S("Fundamentos de Computação", "Prof. Ricardo Souza", 60, 6.0, 7.2, 85),
    S("Matemática Discreta", "Prof.ª Helena Duarte", 80, 4.8, 7.4, 79),
    S("Comunicação e Expressão", "Prof.ª Juliana Rocha", 40, 8.8, 9.6, 96),
  ] },
  { n: 2, term: "2026/1", status: "done", subjects: [
    S("Algoritmos e Estruturas de Dados I", "Prof. André Martins", 80, 8.2, 9.4, 94),
    S("Arquitetura e Organização de Computadores", "Prof. Fábio Teixeira", 60, 5.5, 6.9, 82),
    S("Cálculo Diferencial e Integral", "Prof.ª Helena Duarte", 80, 5.6, 7.0, 77),
    S("Modelagem de Sistemas com UML", "Prof.ª Marina Costa", 60, 9.8, 9.1, 100),
    S("Ética, Cidadania e Tecnologia", "Prof.ª Juliana Rocha", 40, 7.5, 8.0, 90),
  ] },
  { n: 3, term: "2026/2", status: "current", subjects: [
    S("Estruturas de Dados II", "Prof. André Martins", 80, 6.4, null, 86, "Segunda • 19h às 21h"),
    S("Programação Orientada a Objetos", "Prof. Lucas Ferreira", 80, 9.6, null, 98, "Terça • 19h às 21h"),
    S("Engenharia de Requisitos", "Prof. Carlos Mendes", 60, 7.3, null, 81, "Quarta • 19h às 21h"),
    S("Probabilidade e Estatística", "Prof.ª Helena Duarte", 60, 5.1, null, 78, "Quinta • 19h às 21h"),
    S("Redes de Computadores", "Prof. Fábio Teixeira", 60, 7.7, null, 90, "Sexta • 19h às 21h"),
    S("Banco de Dados I", "Prof.ª Paula Ribeiro", 80, 8.9, null, 95, "Sábado • 9h às 11h"),
  ] },
  { n: 4, term: "2027/1", status: "future", subjects: [F("Desenvolvimento Web", 80), F("Análise e Projeto de Sistemas", 80), F("Banco de Dados II", 80), F("Sistemas Operacionais", 60), F("Interação Humano-Computador", 60)] },
  { n: 5, term: "2027/2", status: "future", subjects: [F("Arquitetura de Software", 80), F("Teste e Qualidade de Software", 80), F("Desenvolvimento Mobile", 80), F("Computação em Nuvem", 60), F("Projeto Integrador I", 80)] },
  { n: 6, term: "2028/1", status: "future", subjects: [F("Gerência de Projetos de Software", 80), F("Segurança da Informação", 60), F("DevOps e Integração Contínua", 80), F("Inteligência Artificial", 80), F("Projeto Integrador II", 80)] },
  { n: 7, term: "2028/2", status: "future", subjects: [F("Manutenção e Evolução de Software", 60), F("Empreendedorismo", 60), F("Optativa I", 80), F("Trabalho de Conclusão de Curso I", 80), F("Estágio Supervisionado I", 200)] },
  { n: 8, term: "2029/1", status: "future", subjects: [F("Governança de TI", 60), F("Optativa II", 60), F("Trabalho de Conclusão de Curso II", 80), F("Estágio Supervisionado II", 200)] },
];
const COMPLEMENTARY_CH = 140;
const chOf = (p) => p.subjects.reduce((a, s) => a + s.ch, 0);
const TOTAL_CH = periods.reduce((a, p) => a + chOf(p), 0) + COMPLEMENTARY_CH;
const DONE_CH = periods.filter((p) => p.status === "done").reduce((a, p) => a + chOf(p), 0);
const CURRENT = periods.find((p) => p.status === "current");
const CURRENT_CH = chOf(CURRENT);

const finalGrade = (s) => (s.n1 == null || s.n2 == null ? null : (s.n1 + s.n2) / 2);
function situation(s, p) {
  if (p.status === "future") return ["A cursar", "info"];
  if (s.n2 == null) return ["Em curso", "pending"];
  return finalGrade(s) >= 6 && s.freq >= 75 ? ["Aprovado", "ok"] : ["Reprovado", "bad"];
}
function periodAverage(p) {
  const subs = p.subjects.filter((s) => s.n1 != null);
  if (!subs.length) return null;
  const ch = subs.reduce((a, s) => a + s.ch, 0);
  return subs.reduce((a, s) => a + (finalGrade(s) ?? s.n1) * s.ch, 0) / ch;
}
function periodFreq(p) {
  const subs = p.subjects.filter((s) => s.freq != null);
  return subs.length ? subs.reduce((a, s) => a + s.freq, 0) / subs.length : null;
}
function cr() {
  const subs = periods.filter((p) => p.status === "done").flatMap((p) => p.subjects);
  const ch = subs.reduce((a, s) => a + s.ch, 0);
  return subs.reduce((a, s) => a + finalGrade(s) * s.ch, 0) / ch;
}

/* ---------- Eventos do calendário ---------- */
const EVENT_TYPES = {
  prova: { label: "Provas", color: "#ffb86b", icon: "✎" },
  entrega: { label: "Entregas", color: "#c9a7ff", icon: "⇪" },
  institucional: { label: "Institucional", color: "#7cc4ff", icon: "◆" },
  feriado: { label: "Feriados", color: "#ff9a9a", icon: "☀" },
  financeiro: { label: "Financeiro", color: "#5fe0a6", icon: "＄" },
  secretaria: { label: "Secretaria", color: "#ffe27a", icon: "▤" },
};
const events = [];
const addEvent = (date, title, type, detail = "", extra = {}) => events.push({ id: events.length + 1, date, title, type, detail, ...extra });

// Provas N1 e N2 de cada período (uma por dia, a partir da data inicial)
const EXAM_WEEKS = { 1: ["2025-09-22", "2025-11-24"], 2: ["2026-04-06", "2026-06-08"], 3: ["2026-09-21", "2026-11-30"] };
Object.entries(EXAM_WEEKS).forEach(([n, [n1Start, n2Start]]) => {
  periods[n - 1].subjects.forEach((s, i) => {
    s.n1Date = toISO(addDays(parseISO(n1Start), i));
    s.n2Date = toISO(addDays(parseISO(n2Start), i));
    addEvent(s.n1Date, `Prova N1 — ${s.name}`, "prova", "Avaliação online pelo ambiente virtual • 19h às 21h", { period: +n, subject: i });
    const isKey = s.n2Date === "2026-12-05";
    addEvent(
      s.n2Date,
      `Prova N2 — ${s.name}`,
      "prova",
      isKey
        ? "Prova PRESENCIAL • Polo Uberlândia — Rua dos Ipês, 380, sala 12 • 08h às 10h • Chegue 30 min antes e leve documento oficial com foto."
        : "Avaliação online pelo ambiente virtual • 19h às 21h",
      { period: +n, subject: i, highlight: isKey }
    );
  });
});

[
  ["2025-07-02", "Matrícula de ingresso — 2025/2", "secretaria", "Entrega de RG, CPF, certificado do ensino médio, certificado de reservista e comprovante de residência."],
  ["2025-08-04", "Início das aulas — 2025/2 (1º período)", "institucional", "Semana de acolhimento dos calouros."],
  ["2025-08-08", "Aula inaugural de Engenharia de Software", "institucional", "Transmissão ao vivo • 19h30"],
  ["2025-09-07", "Independência do Brasil", "feriado", "Feriado nacional — sem atividades."],
  ["2025-10-12", "Nossa Senhora Aparecida", "feriado", "Feriado nacional — sem atividades."],
  ["2025-11-02", "Finados", "feriado", "Feriado nacional — sem atividades."],
  ["2025-11-14", "Entrega — Projeto final de Lógica de Programação", "entrega", "Envio pelo ambiente virtual até 23h59."],
  ["2025-11-15", "Proclamação da República", "feriado", "Feriado nacional — sem atividades."],
  ["2025-11-20", "Dia da Consciência Negra", "feriado", "Feriado nacional — sem atividades."],
  ["2025-12-08", "Início dos exames finais — 2025/2", "institucional", "Somente para quem não atingiu média 6,0."],
  ["2025-12-13", "Encerramento do 1º período", "institucional", "Fim das atividades do semestre 2025/2."],
  ["2025-12-25", "Natal", "feriado", "Feriado nacional — sem atividades."],
  ["2026-01-01", "Confraternização Universal", "feriado", "Feriado nacional — sem atividades."],
  ["2026-01-05", "Rematrícula 2026/1 — 2º período", "secretaria", "Prazo de confirmação até 09/01/2026."],
  ["2026-02-09", "Início das aulas — 2026/1 (2º período)", "institucional", "Começo do 2º período."],
  ["2026-02-16", "Carnaval", "feriado", "Ponto facultativo."],
  ["2026-02-17", "Carnaval", "feriado", "Ponto facultativo."],
  ["2026-04-03", "Sexta-feira Santa", "feriado", "Feriado nacional — sem atividades."],
  ["2026-04-21", "Tiradentes", "feriado", "Feriado nacional — sem atividades."],
  ["2026-05-01", "Dia do Trabalho", "feriado", "Feriado nacional — sem atividades."],
  ["2026-05-29", "Entrega — Projeto de Modelagem UML", "entrega", "Diagramas de casos de uso, classes e sequência."],
  ["2026-06-04", "Corpus Christi", "feriado", "Ponto facultativo."],
  ["2026-06-22", "Início dos exames finais — 2026/1", "institucional", "Somente para quem não atingiu média 6,0."],
  ["2026-06-27", "Encerramento do 2º período", "institucional", "Fim das atividades do semestre 2026/1."],
  ["2026-07-01", "Rematrícula 2026/2 — 3º período", "secretaria", "Prazo de confirmação até 08/07/2026."],
  ["2026-07-03", "Histórico escolar atualizado", "secretaria", "Notas do 2º período disponíveis em Documentos."],
  ["2026-08-03", "Início das aulas — 2026/2 (3º período)", "institucional", "Começo do 3º período."],
  ["2026-09-07", "Independência do Brasil", "feriado", "Feriado nacional — sem atividades."],
  ["2026-10-12", "Nossa Senhora Aparecida", "feriado", "Feriado nacional — sem atividades."],
  ["2026-10-30", "Entrega — Modelo entidade-relacionamento (Banco de Dados I)", "entrega", "Envio pelo ambiente virtual até 23h59."],
  ["2026-11-02", "Finados", "feriado", "Feriado nacional — sem atividades."],
  ["2026-11-15", "Proclamação da República", "feriado", "Feriado nacional — sem atividades."],
  ["2026-11-20", "Dia da Consciência Negra", "feriado", "Feriado nacional — sem atividades."],
  ["2026-11-28", "Entrega — Documento de requisitos (Engenharia de Requisitos)", "entrega", "Envio pelo ambiente virtual até 23h59."],
  ["2026-12-14", "Início dos exames finais — 2026/2", "institucional", "Somente para quem não atingir média 6,0."],
  ["2026-12-19", "Encerramento do 3º período", "institucional", "Fim das atividades do semestre 2026/2."],
  ["2026-12-25", "Natal", "feriado", "Feriado nacional — sem atividades."],
  ["2027-01-01", "Confraternização Universal", "feriado", "Feriado nacional — sem atividades."],
  ["2027-01-04", "Rematrícula 2027/1 — 4º período", "secretaria", "Prazo de confirmação até 08/01/2027."],
].forEach(([d, t, ty, det]) => addEvent(d, t, ty, det));

/* ---------- Financeiro ----------
   Vencimento todo dia 12 (valor a pagar R$ 303,25).
   Pagamentos feitos nos dias 8, 9 ou 10, alternando R$ 316,24 e R$ 309,25.
   Novembro/2026 igual à declaração de quitação (R$ 318,42 em 09/11).
   Dezembro/2026 ainda em aberto. */
const DUE_VALUE = 303.25;
const PAID_VALUES = [316.24, 309.25];
const PAY_DAYS = [8, 9, 10];
const QUITACAO_NOV_2026 = "documentos/declaracaoQuitacao.pdf";
const BOLETO_DEZ_2026 = "documentos/boletoDezembro.pdf";
const installments = [];
[
  { term: "2025/2", period: 1, y: 2025, m: 6 },
  { term: "2026/1", period: 2, y: 2026, m: 0 },
  { term: "2026/2", period: 3, y: 2026, m: 6 },
].forEach((sem) => {
  for (let i = 0; i < 6; i++) {
    const id = installments.length + 1;
    const date = new Date(sem.y, sem.m + i, 12);
    const due = toISO(date);
    const ref = `${cap(MONTHS[date.getMonth()])}/${date.getFullYear()}`;
    let paid = toISO(new Date(sem.y, sem.m + i, PAY_DAYS[(id - 1) % PAY_DAYS.length]));
    let value = PAID_VALUES[(id - 1) % PAID_VALUES.length];
    let file = null;
    if (due === "2026-11-12") { paid = "2026-11-09"; value = 318.42; file = QUITACAO_NOV_2026; }
    if (due === "2026-12-12") { paid = null; value = null; file = BOLETO_DEZ_2026; }
    installments.push({ id, term: sem.term, period: sem.period, parcel: i + 1, due, dueValue: DUE_VALUE, paid, value, file, ref });
    addEvent(
      due,
      `Mensalidade ${ref} — ${paid ? "paga" : "a vencer"}`,
      "financeiro",
      paid ? `Parcela ${i + 1}/6 do semestre ${sem.term} • paga em ${fmtDate(paid)} • ${money(value)}` : `Parcela ${i + 1}/6 do semestre ${sem.term} • valor ${money(DUE_VALUE)}`,
      { installment: id }
    );
  }
});
const TERMS = ["2025/2", "2026/1", "2026/2"];
const paidInstallments = installments.filter((i) => i.paid);
const openInstallments = installments.filter((i) => !i.paid);
const nextOpen = openInstallments[0];
const totalPaid = paidInstallments.reduce((a, p) => a + p.value, 0);
const installmentStatus = (i) => (i.paid ? ["Pago", "ok"] : i.due < TODAY ? ["Em atraso", "bad"] : ["A vencer", "pending"]);

events.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
const KEY_EVENT = events.find((e) => e.highlight);
const KEY_SUBJECT = periods[KEY_EVENT.period - 1].subjects[KEY_EVENT.subject];

/* ---------- Notificações ---------- */
const notifications = [
  { id: 1, title: "Prova presencial de Banco de Dados I confirmada", body: "Sua prova N2 de Banco de Dados I será no sábado, 05/12/2026, das 08h às 10h, no Polo Uberlândia (Rua dos Ipês, 380, sala 12). Chegue 30 minutos antes e leve documento oficial com foto.", date: "2026-11-25", cat: "Avaliação", go: { action: "goto-date", date: "2026-12-05" } },
  { id: 2, title: "Calendário de provas N2 publicado", body: "As provas N2 do 3º período acontecem de 30/11 a 05/12/2026. Confira as datas de cada disciplina no calendário.", date: "2026-11-20", cat: "Acadêmico", go: { action: "goto-date", date: "2026-11-30" } },
  { id: 3, title: "Declaração de quitação de novembro disponível", body: "A parcela 5 (novembro/2026) foi paga em 09/11/2026, no valor de R$ 318,42. A declaração de quitação emitida em 26/11/2026 está em Financeiro e em Documentos.", date: "2026-11-26", cat: "Financeiro", go: { page: "finance" } },
  { id: 7, title: "Mensalidade de dezembro vence em 12/12", body: "A parcela 6 (dezembro/2026), no valor de R$ 303,25, vence em 12/12/2026. O boleto fica disponível no AVA Uniube.", date: "2026-11-26", cat: "Financeiro", go: { action: "goto-date", date: "2026-12-12" } },
  { id: 4, title: "Rematrícula 2027/1 — 4º período", body: "A rematrícula para o 4º período acontece de 04 a 08/01/2027. Fique atento ao prazo.", date: "2026-11-10", cat: "Secretaria", go: { action: "goto-date", date: "2027-01-04" } },
  { id: 5, title: "Nota N1 lançada — Banco de Dados I", body: "Sua nota N1 de Banco de Dados I (8,9) foi publicada.", date: "2026-09-28", cat: "Notas", go: { action: "open-period", period: 3, tab: "grades" } },
  { id: 6, title: "Histórico escolar atualizado", body: "O histórico com as notas do 2º período (2026/1) já está disponível em Documentos.", date: "2026-07-03", cat: "Secretaria", go: { page: "documents" } },
].sort((a, b) => b.date.localeCompare(a.date));

/* ---------- Documentos ---------- */
const docs = [
  { id: "historico", icon: "▤", title: "Histórico escolar", desc: "1º e 2º períodos concluídos • 3º período em andamento", status: ["Disponível", "ok"], date: "Atualizado em 03/07/2026", featured: true },
  { id: "quitacao-2026-11", icon: "＄", title: "Declaração de quitação — novembro/2026", desc: "Parcela 5 • paga em 09/11/2026 • R$ 318,42", status: ["PDF oficial", "ok"], date: "Emitida em 26/11/2026", file: QUITACAO_NOV_2026, featured: true },
  { id: "reservista", icon: "✦", title: "Certificado de reservista", desc: "Situação militar regular • entregue na matrícula", status: ["Validado", "ok"], date: "Entregue em 02/07/2025", featured: true },
  { id: "matricula", icon: "✓", title: "Resumo da matrícula", desc: "Semestre 2026/2 • 3º período", status: ["Disponível", "ok"], date: "Gerada na hora" },
  { id: "identidade", icon: "♙", title: "RG e CPF", desc: "Cópias entregues na matrícula", status: ["Validado", "ok"], date: "Entregue em 02/07/2025" },
  { id: "ensino-medio", icon: "◈", title: "Certificado de conclusão do ensino médio", desc: "Com histórico do ensino médio", status: ["Validado", "ok"], date: "Entregue em 02/07/2025" },
  { id: "residencia", icon: "⌂", title: "Comprovante de residência", desc: "Atualizado na rematrícula 2026/2", status: ["Validado", "ok"], date: "Entregue em 01/07/2026" },
];

/* ---------- Estado da interface ---------- */
const CAL_MIN = 2025 * 12 + 6; // julho/2025
const CAL_MAX = 2027 * 12 + 0; // janeiro/2027
const clampMonth = (idx) => Math.min(CAL_MAX, Math.max(CAL_MIN, idx));
const monthIdx = (iso) => { const d = parseISO(iso); return d.getFullYear() * 12 + d.getMonth(); };

const state = {
  page: null,
  courseTab: "subjects",
  coursePeriod: CURRENT.n,
  financeTerm: "all",
  calMonth: clampMonth(monthIdx(TODAY)),
  calSelected: TODAY,
  calFilters: new Set(Object.keys(EVENT_TYPES)),
  settings: Object.assign({ email: true, push: true, examReminder: true, largeText: false, reduceMotion: false, language: "pt-BR" }, store.get("settings", {})),
  read: new Set(store.get("read", [5, 6])),
  tickets: store.get("tickets", []),
};

/* ---------- Componentes ---------- */
const heading = (title, sub, actions = "") =>
  `<div class="page-heading"><div><p class="eyebrow">Área do estudante</p><h1>${title}</h1><p>${sub}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
const panel = (title, content, action = "") =>
  `<section class="panel"><div class="panel-head"><h3>${title}</h3>${action}</div>${content}</section>`;
const stat = (label, value, note, icon, attrs) =>
  `<button class="stat-card" ${attrs}><span class="stat-top">${label}<span class="stat-icon">${icon}</span></span><span class="stat-value">${value}</span><span class="stat-note">${note}</span></button>`;
const field = (label, value, full = false) =>
  `<div class="field${full ? " full" : ""}"><span class="field-label">${label}</span><strong>${value}</strong></div>`;
const pill = ([text, kind]) => `<span class="pill ${kind || ""}">${text}</span>`;
const dateBox = (iso, exam = false) => { const d = parseISO(iso); return `<div class="date-box${exam ? " exam" : ""}"><b>${String(d.getDate()).padStart(2, "0")}</b><small>${MONTHS_SHORT[d.getMonth()]}</small></div>`; };
const empty = (icon, title, text) => `<div class="empty-state"><div class="empty-icon">${icon}</div><strong>${title}</strong><p>${text}</p></div>`;
const demoNote = (text = "Documento demonstrativo gerado pelo portal de testes — sem validade oficial.") => `<p class="doc-note">${text}</p>`;
const goAttrs = (go) => go.page ? `data-page="${go.page}"` : `data-action="${go.action}"${go.date ? ` data-date="${go.date}"` : ""}${go.period ? ` data-period="${go.period}"` : ""}${go.tab ? ` data-tab="${go.tab}"` : ""}`;

function eventItem(e) {
  const t = EVENT_TYPES[e.type];
  return `<button class="list-item" data-action="open-event" data-id="${e.id}">${dateBox(e.date, e.highlight)}<span class="item-main"><strong>${esc(e.title)}</strong><small>${WEEKDAYS[parseISO(e.date).getDay()]} • ${esc(e.detail.split(" • ")[0])}</small></span><span class="item-side"><span class="pill" style="box-shadow:inset 0 0 0 1px ${t.color}">${t.label.replace(/s$/, "")}</span></span></button>`;
}
function notificationItem(n) {
  const unread = !state.read.has(n.id);
  return `<button class="list-item${unread ? " unread" : ""}" data-action="open-notification" data-id="${n.id}"><span class="item-icon">✉</span><span class="item-main"><strong>${esc(n.title)}</strong><small>${n.cat} • ${fmtDate(n.date)}</small></span></button>`;
}

/* ==========================================================================
   Páginas
   ========================================================================== */
function home() {
  const d = daysUntil(KEY_EVENT.date);
  const countdown = d > 1 ? `Faltam ${d} dias` : d === 1 ? "É amanhã!" : d === 0 ? "É hoje!" : "Prova realizada";
  const upcoming = events.filter((e) => e.date >= TODAY && e.type !== "financeiro").slice(0, 5);
  const unread = notifications.filter((n) => !state.read.has(n.id)).length;
  const done = (DONE_CH / TOTAL_CH) * 100;
  const doing = (CURRENT_CH / TOTAL_CH) * 100;

  return `
  ${heading(`Olá, ${esc(student.firstName)}!`, "Aqui está o resumo completo da sua vida acadêmica.")}
  <section class="hero">
    <div>
      <span class="eyebrow">${student.course} • ${CURRENT.n}º período</span>
      <h2>Semestre ${CURRENT.term} em andamento</h2>
      <p>Reta final do 3º período: provas N2 de 30/11 a 05/12 e encerramento do semestre em 19/12/2026.</p>
      <span class="tag">Matrícula ativa • RA ${student.ra}</span>
    </div>
    <button class="hero-exam" data-action="goto-date" data-date="${KEY_EVENT.date}">
      <span class="eyebrow">Próxima prova presencial</span>
      <span class="count">${countdown}</span>
      <strong>${KEY_SUBJECT.name} — N2</strong>
      <small>${cap(fmtLong(KEY_EVENT.date))} • 08h às 10h</small>
      <span class="go">Ver no calendário →</span>
    </button>
  </section>

  <div class="grid stats-grid">
    ${stat("Situação acadêmica", "Ativa", "Matrícula regular 2026/2", "✓", 'data-page="profile"')}
    ${stat("Período atual", `${CURRENT.n}º de ${student.totalPeriods}`, student.course, "▤", 'data-page="courses"')}
    ${stat("Média geral (CR)", num(cr()), "1º e 2º períodos concluídos", "★", 'data-action="open-doc" data-id="historico"')}
    ${stat("Frequência", `${num(periodFreq(CURRENT), 0)}%`, "Média do 3º período", "◷", `data-action="open-period" data-period="${CURRENT.n}" data-tab="grades"`)}
    ${stat("Financeiro", openInstallments.some((i) => i.due < TODAY) ? "Em atraso" : "Em dia", `${paidInstallments.length} de ${installments.length} pagas${nextOpen ? ` • ${nextOpen.ref.split("/")[0].toLowerCase()} a vencer` : ""}`, "＄", 'data-page="finance"')}
    ${stat("Notificações", unread ? `${unread} nova${unread > 1 ? "s" : ""}` : "Nenhuma nova", "Avisos do portal", "✉", 'data-page="notifications"')}
  </div>

  <div class="grid dashboard-grid">
    <div>
      ${panel("Meu curso", `
        <div class="list"><button class="list-item" data-page="course"><span class="item-icon">⌘</span><span class="item-main"><strong>${student.course}</strong><small>${student.degree} • EAD • ingresso ${student.entry}</small></span><span class="item-side">Acessar →</span></button></div>
        <div class="progress" role="img" aria-label="${Math.round(done)}% concluído e ${Math.round(doing)}% em curso"><span class="done" style="width:${done}%"></span><span class="doing" style="width:${doing}%"></span></div>
        <div class="progress-meta">
          <span><span class="legend-dot" style="background:#fff"></span>Concluído: ${DONE_CH} h</span>
          <span><span class="legend-dot" style="background:rgba(255,255,255,.42)"></span>Em curso: ${CURRENT_CH} h</span>
          <span>Total do curso: ${TOTAL_CH.toLocaleString("pt-BR")} h</span>
        </div>
        <div class="timeline">${periods.map((p) => `<button class="${p.status}" data-action="open-period" data-period="${p.n}" title="${p.n}º período — ${p.term}"><b>${p.n}º</b>${p.status === "done" ? "✓ concluído" : p.status === "current" ? "atual" : p.term}</button>`).join("")}</div>
      `, `<button class="text-link" data-page="courses">Ver detalhes</button>`)}

      ${panel("Notas do 3º período", `<div class="list">${CURRENT.subjects.map((s, i) => `
        <button class="list-item" data-action="open-subject" data-period="${CURRENT.n}" data-index="${i}">
          <span class="item-main"><strong>${s.name}</strong><small>${s.prof} • N2 em ${fmtDate(s.n2Date)}</small></span>
          <span class="item-side"><span class="grade-big">${num(s.n1)}</span><span>N1</span></span>
        </button>`).join("")}</div>`,
        `<button class="text-link" data-action="open-period" data-period="${CURRENT.n}" data-tab="grades">Notas e frequência</button>`)}

      ${panel("Desempenho por período", `<div class="list">${periods.filter((p) => p.status !== "future").map((p) => `
        <button class="list-item" data-action="open-period" data-period="${p.n}" data-tab="grades">
          <span class="item-icon">${p.n}º</span>
          <span class="item-main"><strong>${p.n}º período — ${p.term}</strong><small>${p.subjects.length} disciplinas • ${chOf(p)} h • frequência ${num(periodFreq(p), 0)}%</small></span>
          <span class="item-side"><span class="grade-big">${num(periodAverage(p))}</span>${pill(p.status === "done" ? ["Concluído", "ok"] : ["Parcial (N1)", "pending"])}</span>
        </button>`).join("")}</div>`)}
    </div>

    <div>
      ${panel("Próximos compromissos", upcoming.length ? `<div class="list">${upcoming.map(eventItem).join("")}</div>` : empty("▦", "Nada por aqui", "Nenhum compromisso futuro."), `<button class="text-link" data-page="calendar">Calendário</button>`)}
      ${panel("Avisos recentes", `<div class="list">${notifications.slice(0, 4).map(notificationItem).join("")}</div>`, `<button class="text-link" data-page="notifications">Ver todos</button>`)}
      ${panel("Acesso rápido", `<div class="list">
        <a class="list-item" href="${AVA_URL}" target="_blank" rel="noopener"><span class="item-icon">◈</span><span class="item-main"><strong>AVA Uniube</strong><small>Ambiente virtual oficial • abre em nova aba</small></span><span class="item-side">↗</span></a>
        <button class="list-item" data-action="open-doc" data-id="historico"><span class="item-icon">▤</span><span class="item-main"><strong>Histórico escolar</strong><small>Notas dos períodos concluídos</small></span></button>
        <button class="list-item" data-action="open-doc" data-id="matricula"><span class="item-icon">✓</span><span class="item-main"><strong>Resumo da matrícula</strong><small>Semestre 2026/2</small></span></button>
        <button class="list-item" data-action="open-period" data-period="${CURRENT.n}" data-tab="materials"><span class="item-icon">▧</span><span class="item-main"><strong>Materiais de aula</strong><small>Planos, apostilas e listas</small></span></button>
        <button class="list-item" data-page="support"><span class="item-icon">?</span><span class="item-main"><strong>Central de atendimento</strong><small>Abrir uma solicitação</small></span></button>
      </div>`)}
    </div>
  </div>`;
}

function profile() {
  const a = student.address;
  return `
  ${heading("Meu perfil", "Seus dados pessoais, de contato, endereço e vínculo acadêmico.",
    `<button class="btn btn-ghost" data-action="edit-profile">✎ Dados</button><button class="btn btn-ghost" data-action="change-password">⚿ Senha</button>`)}
  <div class="grid profile-layout">
    <div class="panel profile-card">
      <button class="photo-btn" data-action="photo-menu" aria-label="Foto de perfil: ver ou trocar"><img class="profile-photo" src="${photoSrc()}" alt="Foto de ${esc(student.name)}"></button>
      <h3 class="profile-name">${esc(student.name.toUpperCase())}</h3>
      <p class="profile-ra">${student.ra}</p>
      <span class="pill ok">● Matrícula ativa</span>
      <div class="contact-list">
        <button class="contact-row" data-action="copy" data-text="${esc(student.email)}"><span>✉</span>${info(student.email)}</button>
        <button class="contact-row" data-action="edit-profile"><span>☏</span>${info(student.landline)}</button>
        <button class="contact-row" data-action="copy" data-text="${esc(student.phone)}"><span>▯</span>${info(student.phone)}</button>
        <a class="contact-row" ${student.whatsapp ? `href="https://wa.me/55${student.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener"` : `href="#" data-action="edit-profile"`}><span>✆</span>${info(student.whatsapp)}</a>
      </div>
      <button class="btn btn-ghost" data-action="upload-photo">▣ ${student.photo ? "Trocar foto" : "Enviar foto"}</button>
      <a class="btn btn-ghost" href="${AVA_URL}" target="_blank" rel="noopener">◈ Abrir AVA Uniube ↗</a>
    </div>
    <div>
      ${panel("Perfil", `<div class="field-grid">
        ${field("Apelido", info(student.nickname), true)}
        ${field("Descrição", student.description ? esc(student.description) : "Nenhuma descrição cadastrada.", true)}
      </div>`, `<button class="text-link" data-action="edit-profile">Editar</button>`)}
      ${panel("Dados pessoais", `<div class="field-grid">
        ${field("Nome completo", esc(student.name))}
        ${field("RA", student.ra)}
        ${field("CPF", info(student.cpf))}
        ${field("RG", info(student.rg))}
        ${field("Data de nascimento", info(student.birth))}
        ${field("Contato de emergência", info(student.emergency))}
      </div>`, `<button class="text-link" data-action="edit-profile">Editar</button>`)}
      ${panel("Endereço", `<div class="field-grid">
        ${field("CEP", esc(a.cep))}
        ${field("Cidade", `${esc(a.city.toUpperCase())} - ${esc(a.uf)}`)}
        ${field("Endereço", esc(a.street.toUpperCase()))}
        ${field("Número", esc(a.number))}
        ${field("Bairro", esc(a.district.toUpperCase()))}
        ${field("Complemento", info(a.complement))}
      </div>`, `<button class="text-link" data-action="edit-profile">Editar</button>`)}
      ${panel("Dados acadêmicos", `<div class="field-grid">
        ${field("Registro acadêmico (RA)", student.ra)}
        ${field("Curso", `${student.course} — ${student.degree}`)}
        ${field("Modalidade", student.modality)}
        ${field("Polo de apoio", student.polo)}
        ${field("Período atual", `${CURRENT.n}º de ${student.totalPeriods} (${CURRENT.term})`)}
        ${field("Turno", student.shift)}
        ${field("Ingresso", student.entry)}
        ${field("Previsão de conclusão", student.conclusion)}
      </div>`, `<button class="text-link" data-page="courses">Ver curso</button>`)}
    </div>
  </div>`;
}

function address() {
  const campus = "Av. das Acácias, 1200 — Centro, Uberlândia — MG, CEP 38400-000";
  const polo = "Rua dos Ipês, 380, sala 12 — Centro, Uberlândia — MG, CEP 38400-120";
  return `
  ${heading("Endereço acadêmico", "Onde fica a instituição, o seu polo de apoio e como falar com cada setor.")}
  <div class="course-card">
    <div class="course-symbol">⌖</div>
    <div class="course-card-main"><h3>Universidade Horizonte</h3><p>Instituição fictícia • Campus Central • Uberlândia — MG</p></div>
    <button class="btn btn-ghost" data-action="copy" data-text="${campus}">⧉ Copiar endereço</button>
  </div>
  <div class="grid two-col">
    ${panel("Campus sede", `<div class="field-grid">
      ${field("Endereço", "Av. das Acácias, 1200 — Centro", true)}
      ${field("Cidade / UF", "Uberlândia — MG")}
      ${field("CEP", "38400-000")}
      ${field("Telefone geral", "(34) 3000-0000")}
      ${field("Funcionamento", "Seg. a sex., 8h às 21h • Sáb., 8h às 12h")}
    </div>`, `<button class="text-link" data-action="copy" data-text="${campus}">Copiar</button>`)}
    ${panel("Polo de apoio presencial", `<div class="field-grid">
      ${field("Polo", student.polo, true)}
      ${field("Endereço", "Rua dos Ipês, 380, sala 12 — Centro", true)}
      ${field("CEP", "38400-120")}
      ${field("Telefone", "(34) 3000-1200")}
      ${field("Uso", "Provas presenciais, laboratório e entrega de documentos", true)}
      ${field("Próxima ida ao polo", `<button class="text-link" data-action="goto-date" data-date="${KEY_EVENT.date}">05/12/2026 — prova de ${KEY_SUBJECT.name}</button>`, true)}
    </div>`, `<button class="text-link" data-action="copy" data-text="${polo}">Copiar</button>`)}
    ${panel("Seu vínculo acadêmico", `<div class="field-grid">
      ${field("Curso", student.course)}
      ${field("RA", student.ra)}
      ${field("Unidade responsável", "Escola de Tecnologia")}
      ${field("Coordenação", student.coordinator)}
      ${field("Modalidade", "EAD")}
      ${field("Período", `${CURRENT.n}º período`)}
    </div>`)}
    ${panel("Setores e contatos", `<div class="list">
      <button class="list-item" data-action="copy" data-text="secretaria@unihorizonte.edu.br"><span class="item-icon">▤</span><span class="item-main"><strong>Secretaria acadêmica</strong><small>secretaria@unihorizonte.edu.br • (34) 3000-0010</small></span><span class="item-side">Copiar</span></button>
      <button class="list-item" data-action="copy" data-text="financeiro@unihorizonte.edu.br"><span class="item-icon">＄</span><span class="item-main"><strong>Financeiro</strong><small>financeiro@unihorizonte.edu.br • (34) 3000-0020</small></span><span class="item-side">Copiar</span></button>
      <button class="list-item" data-action="copy" data-text="coord.software@unihorizonte.edu.br"><span class="item-icon">⌘</span><span class="item-main"><strong>Coordenação de Engenharia de Software</strong><small>coord.software@unihorizonte.edu.br • ${student.coordinator}</small></span><span class="item-side">Copiar</span></button>
      <button class="list-item" data-page="support"><span class="item-icon">?</span><span class="item-main"><strong>Suporte técnico</strong><small>Abrir solicitação pela central</small></span><span class="item-side">Abrir →</span></button>
    </div>`)}
  </div>
  ${panel("Seu endereço cadastrado", `<div class="field-row"><span>${esc(fullAddress())}</span><button class="btn btn-ghost btn-sm" data-action="edit-profile">✎ Atualizar</button></div>`)}`;
}

function courses() {
  const done = Math.round((DONE_CH / TOTAL_CH) * 100);
  return `
  ${heading("Meus cursos", "Acompanhe seu curso, seus períodos e sua trajetória acadêmica.")}
  <div class="course-card">
    <div class="course-symbol">⌘</div>
    <div class="course-card-main">
      <h3>${student.course}</h3>
      <p>${student.degree} • EAD • ${CURRENT.n}º período • RA ${student.ra}</p>
      <div class="progress"><span class="done" style="width:${(DONE_CH / TOTAL_CH) * 100}%"></span><span class="doing" style="width:${(CURRENT_CH / TOTAL_CH) * 100}%"></span></div>
      <div class="progress-meta"><span>${done}% concluído</span><span>${DONE_CH + CURRENT_CH} h de ${TOTAL_CH.toLocaleString("pt-BR")} h com o semestre atual</span></div>
    </div>
    <button class="btn btn-primary" data-action="open-period" data-period="${CURRENT.n}" data-tab="subjects">Acessar curso →</button>
  </div>
  <div class="grid two-col">
    ${panel("Resumo acadêmico", `<div class="field-grid">
      ${field("Ingresso", student.entry)}
      ${field("Previsão de conclusão", student.conclusion)}
      ${field("Carga horária total", `${TOTAL_CH.toLocaleString("pt-BR")} h`)}
      ${field("Carga horária concluída", `${DONE_CH} h`)}
      ${field("Média geral (CR)", num(cr()))}
      ${field("Atividades complementares", `${COMPLEMENTARY_CH} h exigidas`)}
      ${field("Coordenação", student.coordinator)}
      ${field("Polo", student.polo)}
    </div>`)}
    ${panel("Períodos", `<div class="list">${periods.map((p) => `
      <button class="list-item" data-action="open-period" data-period="${p.n}" data-tab="subjects">
        <span class="item-icon">${p.n}º</span>
        <span class="item-main"><strong>${p.n}º período — ${p.term}</strong><small>${p.subjects.length} disciplinas • ${chOf(p)} h${p.status !== "future" ? ` • média ${num(periodAverage(p))}` : ""}</small></span>
        <span class="item-side">${pill(p.status === "done" ? ["Concluído", "ok"] : p.status === "current" ? ["Em andamento", "pending"] : ["A cursar", "info"])}</span>
      </button>`).join("")}</div>`)}
  </div>`;
}

function course() {
  const p = periods[state.coursePeriod - 1];
  const tabs = [["subjects", "Disciplinas"], ["grades", "Notas e frequência"], ["curriculum", "Grade curricular"], ["materials", "Materiais"]];
  let content = "";

  if (state.courseTab === "subjects") {
    content = `<div class="list">${p.subjects.map((s, i) => {
      const g = p.status === "done" ? num(finalGrade(s)) : p.status === "current" ? num(s.n1) : "—";
      const gl = p.status === "done" ? "Média final" : p.status === "current" ? "N1" : "";
      return `<button class="list-item" data-action="open-subject" data-period="${p.n}" data-index="${i}">
        <span class="item-icon">${i + 1}</span>
        <span class="item-main"><strong>${s.name}</strong><small>${s.prof ? s.prof + " • " : ""}${s.ch} h${s.day ? " • " + s.day : ""}</small></span>
        <span class="item-side">${gl ? `<span class="grade-big">${g}</span><span>${gl}</span>` : ""}${pill(situation(s, p))}</span>
      </button>`;
    }).join("")}</div>`;
  }

  if (state.courseTab === "grades") {
    content = p.status === "future"
      ? empty("◷", "Período ainda não iniciado", `As notas do ${p.n}º período aparecem a partir de ${p.term}.`)
      : `<div class="table-wrap"><table>
        <thead><tr><th>Disciplina</th><th class="num">CH</th><th class="num">N1</th><th class="num">N2</th><th class="num">Média</th><th class="num">Freq.</th><th>Situação</th></tr></thead>
        <tbody>${p.subjects.map((s, i) => `<tr class="clickable" tabindex="0" data-action="open-subject" data-period="${p.n}" data-index="${i}">
          <td><strong>${s.name}</strong></td><td class="num">${s.ch} h</td><td class="num">${num(s.n1)}</td>
          <td class="num">${s.n2 == null ? fmtDate(s.n2Date).slice(0, 5) : num(s.n2)}</td>
          <td class="num">${num(finalGrade(s))}</td><td class="num">${s.freq}%</td><td>${pill(situation(s, p))}</td></tr>`).join("")}</tbody>
        <tfoot><tr><td>Total / média do período</td><td class="num">${chOf(p)} h</td><td></td><td></td><td class="num">${num(periodAverage(p))}</td><td class="num">${num(periodFreq(p), 0)}%</td><td></td></tr></tfoot>
      </table></div>
      <p class="doc-note">Média final = (N1 + N2) ÷ 2. Aprovação com média ≥ 6,0 e frequência ≥ 75%.${p.status === "current" ? " No período atual a média mostrada é parcial (só N1)." : ""}</p>`;
  }

  if (state.courseTab === "curriculum") {
    content = `<div class="curriculum-grid">${periods.map((q) => `
      <button class="curriculum-card ${q.status}" data-action="course-period" data-period="${q.n}">
        <h4><span>${q.n}º período</span><span>${q.status === "done" ? "✓" : q.status === "current" ? "atual" : q.term}</span></h4>
        <ul>${q.subjects.map((s) => `<li>${s.name} (${s.ch} h)</li>`).join("")}</ul>
      </button>`).join("")}</div>
      <p class="doc-note">Além das disciplinas: ${COMPLEMENTARY_CH} h de atividades complementares. Carga horária total: ${TOTAL_CH.toLocaleString("pt-BR")} h.</p>`;
  }

  if (state.courseTab === "materials") {
    content = p.status === "future"
      ? empty("▧", "Materiais ainda não publicados", `Os materiais do ${p.n}º período ficam disponíveis no início de ${p.term}.`)
      : p.subjects.map((s, i) => `<div class="material-group"><h4>${s.name}</h4><div class="material-buttons">${MATERIALS.map(([k, label, icon]) =>
        `<button class="btn btn-ghost btn-sm" data-action="open-material" data-period="${p.n}" data-index="${i}" data-kind="${k}">${icon} ${label}</button>`).join("")}</div></div>`).join("");
  }

  return `
  ${heading(student.course, `${student.degree} • EAD • você está no ${CURRENT.n}º período`, `<button class="btn btn-ghost" data-page="courses">← Meus cursos</button>`)}
  <div class="panel">
    <p class="eyebrow">Escolha o período</p>
    <div class="chips">${periods.map((q) => `<button class="chip ${q.n === p.n ? "active" : ""} ${q.status === "done" ? "done" : ""}" data-action="course-period" data-period="${q.n}">${q.n}º <small>${q.term}${q.status === "current" ? " • atual" : q.status === "done" ? " ✓" : ""}</small></button>`).join("")}</div>
    <div class="tabs">${tabs.map(([id, label]) => `<button class="tab ${state.courseTab === id ? "active" : ""}" data-action="course-tab" data-tab="${id}">${label}</button>`).join("")}</div>
    ${state.courseTab !== "curriculum" ? `<p class="eyebrow">${p.n}º período — ${p.term} • ${p.status === "done" ? "concluído" : p.status === "current" ? "em andamento" : "previsto"}</p>` : ""}
    ${content}
  </div>`;
}
const MATERIALS = [["plano", "Plano de ensino", "▤"], ["apostila", "Apostila", "▧"], ["exercicios", "Lista de exercícios", "✎"], ["gravacoes", "Aulas gravadas", "▶"]];

function finance() {
  const list = state.financeTerm === "all" ? installments : installments.filter((i) => i.term === state.financeTerm);
  return `
  ${heading("Financeiro", `${paidInstallments.length} parcelas pagas${nextOpen ? ` • ${nextOpen.ref.toLowerCase()} vence em ${fmtDate(nextOpen.due)}` : ""}.`,
    `<a class="btn btn-ghost" href="${QUITACAO_NOV_2026}" target="_blank" rel="noopener">▤ Quitação de novembro (PDF)</a><button class="btn btn-ghost" data-action="finance-statement">▤ Resumo de pagamentos</button>`)}
  <div class="grid stats-grid four">
    ${stat("Total pago", money(totalPaid), `${paidInstallments.length} parcelas • 2025/2 a 2026/2`, "＄", 'data-action="finance-statement"')}
    ${stat("Parcelas pagas", `${paidInstallments.length}/${installments.length}`, `${openInstallments.length} em aberto`, "✓", 'data-action="finance-term" data-term="all"')}
    ${stat("Valor da parcela", money(DUE_VALUE), "Vencimento todo dia 12", "▦", nextOpen ? `data-action="open-receipt" data-id="${nextOpen.id}"` : 'data-action="finance-statement"')}
    ${stat("Próximo vencimento", nextOpen ? fmtDate(nextOpen.due).slice(0, 5) : "—", nextOpen ? `${nextOpen.ref} • ${installmentStatus(nextOpen)[0].toLowerCase()}` : "Nada em aberto", "★", nextOpen ? `data-action="goto-date" data-date="${nextOpen.due}"` : 'data-action="finance-statement"')}
  </div>
  <div class="grid three-col" style="margin-bottom:1rem">
    ${TERMS.map((t) => {
      const items = installments.filter((i) => i.term === t);
      const paid = items.filter((i) => i.paid);
      const p = items[0].period;
      const done = paid.length === items.length;
      return `<button class="feature-card" data-action="finance-term" data-term="${t}"><span class="item-icon">${p}º</span><span><strong>Semestre ${t}</strong><small>${p}º período • ${paid.length}/${items.length} pagas • ${money(paid.reduce((a, i) => a + i.value, 0))}</small>${pill(done ? ["Pago ✓", "ok"] : [`${items.length - paid.length} a vencer`, "pending"])}</span></button>`;
    }).join("")}
  </div>
  ${panel("Lançamentos", `
    <div class="chips">
      <button class="chip ${state.financeTerm === "all" ? "active" : ""}" data-action="finance-term" data-term="all">Todos <small>${installments.length}</small></button>
      ${TERMS.map((t) => `<button class="chip ${state.financeTerm === t ? "active" : ""}" data-action="finance-term" data-term="${t}">${t}</button>`).join("")}
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>Referência</th><th>Vencimento</th><th class="num">A pagar</th><th>Pago em</th><th class="num">Valor pago</th><th>Situação</th><th>Arquivo</th></tr></thead>
      <tbody>${list.slice().reverse().map((i) => `<tr class="clickable" tabindex="0" data-action="open-receipt" data-id="${i.id}">
        <td><strong>${i.ref}</strong><br><small style="color:var(--muted)">Parcela ${i.parcel}/6 • ${i.term}</small></td><td>${fmtDate(i.due)}</td>
        <td class="num">${money(i.dueValue)}</td><td>${i.paid ? fmtDate(i.paid) : "—"}</td>
        <td class="num">${i.paid ? money(i.value) : "—"}</td><td>${pill(installmentStatus(i))}</td>
        <td>${i.file ? `<a class="text-link" href="${i.file}" target="_blank" rel="noopener">Abrir PDF</a>` : "—"}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td colspan="4">Total pago ${state.financeTerm === "all" ? "" : state.financeTerm}</td><td class="num">${money(list.filter((i) => i.paid).reduce((a, i) => a + i.value, 0))}</td><td colspan="2"></td></tr></tfoot>
    </table></div>
    <p class="doc-note">Clique em um lançamento para ver os detalhes. Boletos e comprovantes oficiais ficam no AVA Uniube.</p>`)}`;
}

function calendar() {
  const y = Math.floor(state.calMonth / 12), m = state.calMonth % 12;
  const first = new Date(y, m, 1);
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const visible = (e) => state.calFilters.has(e.type);
  const onDay = (iso) => events.filter((e) => e.date === iso && visible(e));

  let cells = WEEKDAYS.map((w) => `<div class="cal-dow">${w}</div>`).join("");
  for (let i = 0; i < first.getDay(); i++) cells += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = toISO(new Date(y, m, d));
    const evs = onDay(iso);
    const cls = ["cal-day", iso === TODAY && "today", iso === state.calSelected && "selected", evs.some((e) => e.highlight) && "key"].filter(Boolean).join(" ");
    cells += `<button class="${cls}" data-action="cal-day" data-date="${iso}" aria-label="${d} de ${MONTHS[m]}: ${evs.length} evento(s)">
      <span class="d">${d}</span>
      ${evs.slice(0, 2).map((e) => `<span class="cal-ev" style="--c:${EVENT_TYPES[e.type].color}">${esc(e.title)}</span>`).join("")}
      ${evs.length > 2 ? `<span class="cal-more">+${evs.length - 2} evento(s)</span>` : ""}
      <span class="cal-dots">${evs.slice(0, 4).map((e) => `<span class="type-dot" style="--c:${EVENT_TYPES[e.type].color}"></span>`).join("")}</span>
    </button>`;
  }

  const selected = events.filter((e) => e.date === state.calSelected && visible(e));
  const upcoming = events.filter((e) => e.date >= TODAY && visible(e)).slice(0, 6);
  const termStarts = [["2025/2", 2025 * 12 + 7], ["2026/1", 2026 * 12 + 1], ["2026/2", 2026 * 12 + 7]];

  return `
  ${heading("Calendário acadêmico", "Seus três semestres desde o ingresso: 2025/2, 2026/1 e 2026/2.",
    `<button class="btn btn-ghost" data-action="cal-today">◷ Hoje</button><button class="btn btn-primary" data-action="goto-date" data-date="${KEY_EVENT.date}">✎ Prova de 05/12</button>`)}
  <div class="chips">
    ${termStarts.map(([t, idx]) => `<button class="chip" data-action="cal-month" data-month="${idx}">Semestre ${t}</button>`).join("")}
  </div>
  <div class="chips" aria-label="Filtrar tipos de evento">
    ${Object.entries(EVENT_TYPES).map(([k, t]) => `<button class="chip ${state.calFilters.has(k) ? "" : "off"}" data-action="cal-filter" data-type="${k}" aria-pressed="${state.calFilters.has(k)}"><span class="type-dot" style="--c:${t.color}"></span>${t.label}</button>`).join("")}
  </div>
  <div class="grid cal-layout">
    <section class="panel">
      <div class="cal-head">
        <button class="icon-button" data-action="cal-prev" aria-label="Mês anterior" ${state.calMonth <= CAL_MIN ? "disabled" : ""}>‹</button>
        <h3>${cap(MONTHS[m])} de ${y}</h3>
        <button class="icon-button" data-action="cal-next" aria-label="Próximo mês" ${state.calMonth >= CAL_MAX ? "disabled" : ""}>›</button>
      </div>
      <div class="cal-grid">${cells}</div>
    </section>
    <div>
      ${panel(cap(fmtLong(state.calSelected)), selected.length ? `<div class="list">${selected.map(eventItem).join("")}</div>` : empty("▦", "Dia livre", "Nenhum evento neste dia."))}
      ${panel("Próximos eventos", upcoming.length ? `<div class="list">${upcoming.map(eventItem).join("")}</div>` : empty("▦", "Sem eventos", "Nenhum evento futuro com os filtros atuais."))}
    </div>
  </div>`;
}

function documents() {
  return `
  ${heading("Documentos", "Histórico escolar, reservista e demais documentos do seu cadastro.")}
  <div class="grid two-col" style="margin-bottom:1rem">
    ${docs.filter((d) => d.featured).map((d) => `<button class="feature-card" data-action="open-doc" data-id="${d.id}"><span class="item-icon">${d.icon}</span><span><strong>${d.title}</strong><small>${d.desc}</small><small>${d.date}</small>${pill(d.status)}</span></button>`).join("")}
  </div>
  ${panel("Todos os documentos", `<div class="list">${docs.map((d) => `
    <button class="list-item" data-action="open-doc" data-id="${d.id}"><span class="item-icon">${d.icon}</span>
      <span class="item-main"><strong>${d.title}</strong><small>${d.desc} • ${d.date}</small></span>
      <span class="item-side">${pill(d.status)}<span>Abrir →</span></span></button>`).join("")}</div>`)}
  <p class="doc-note">Os documentos deste portal são demonstrativos e não comprovam vínculo acadêmico.</p>`;
}

function notificationsPage() {
  const unread = notifications.filter((n) => !state.read.has(n.id)).length;
  return `
  ${heading("Notificações", unread ? `Você tem ${unread} aviso(s) não lido(s).` : "Tudo lido por aqui.",
    `<button class="btn btn-ghost" data-action="read-all" ${unread ? "" : "disabled"}>✓ Marcar todas como lidas</button>`)}
  ${panel("Todos os avisos", `<div class="list">${notifications.map(notificationItem).join("")}</div>`)}`;
}

function support() {
  return `
  ${heading("Central de atendimento", "Abra uma solicitação ou fale direto com o setor certo.")}
  <div class="grid two-col">
    <div>
      ${panel("Nova solicitação", `
        <form data-form="support" class="form-grid">
          <div><label class="field-label" for="supTopic">Assunto</label><select id="supTopic" name="topic" class="form-control"><option>Secretaria acadêmica</option><option>Financeiro</option><option>Suporte técnico</option><option>Coordenação do curso</option></select></div>
          <div><label class="field-label" for="supPriority">Prioridade</label><select id="supPriority" name="priority" class="form-control"><option>Normal</option><option>Alta</option><option>Baixa</option></select></div>
          <div class="full"><label class="field-label" for="supTitle">Título</label><input id="supTitle" name="title" class="form-control" placeholder="Ex.: Dúvida sobre a prova presencial" required></div>
          <div class="full"><label class="field-label" for="supMsg">Mensagem</label><textarea id="supMsg" name="message" class="form-control" rows="4" placeholder="Descreva como podemos ajudar..." required></textarea></div>
          <div class="full"><button class="btn btn-primary" type="submit">Enviar solicitação →</button></div>
        </form>`)}
      ${panel("Minhas solicitações", state.tickets.length ? `<div class="list">${state.tickets.map((t) => `
        <button class="list-item" data-action="open-ticket" data-id="${t.id}"><span class="item-icon">?</span>
          <span class="item-main"><strong>${esc(t.title)}</strong><small>Protocolo ${t.id} • ${esc(t.topic)} • ${fmtDate(t.date)}</small></span>
          <span class="item-side">${pill(["Em análise", "pending"])}</span></button>`).join("")}</div>`
        : empty("?", "Nenhuma solicitação", "As solicitações que você enviar aparecem aqui."))}
    </div>
    <div>
      ${panel("Canais de atendimento", `<div class="list">
        <button class="list-item" data-action="copy" data-text="(34) 3000-0010"><span class="item-icon">☏</span><span class="item-main"><strong>Telefone da secretaria</strong><small>(34) 3000-0010 • seg. a sex., 8h às 21h</small></span><span class="item-side">Copiar</span></button>
        <button class="list-item" data-action="copy" data-text="(34) 99000-0000"><span class="item-icon">✆</span><span class="item-main"><strong>WhatsApp do aluno</strong><small>(34) 99000-0000</small></span><span class="item-side">Copiar</span></button>
        <button class="list-item" data-action="copy" data-text="atendimento@unihorizonte.edu.br"><span class="item-icon">✉</span><span class="item-main"><strong>E-mail</strong><small>atendimento@unihorizonte.edu.br</small></span><span class="item-side">Copiar</span></button>
        <button class="list-item" data-page="address"><span class="item-icon">⌖</span><span class="item-main"><strong>Atendimento presencial</strong><small>${student.polo}</small></span><span class="item-side">Ver →</span></button>
      </div>`)}
      ${panel("Perguntas frequentes", `
        <details class="faq"><summary>Onde faço a prova presencial de 05/12?</summary><p>No ${student.polo}, Rua dos Ipês, 380, sala 12, das 08h às 10h. Leve documento oficial com foto.</p></details>
        <details class="faq"><summary>Como emito meu histórico escolar?</summary><p>Em Documentos → Histórico escolar → Imprimir / salvar PDF.</p></details>
        <details class="faq"><summary>Como funciona a média?</summary><p>Média final = (N1 + N2) ÷ 2. É preciso média 6,0 e frequência mínima de 75%.</p></details>
        <details class="faq"><summary>Quando é a rematrícula do 4º período?</summary><p>De 04 a 08/01/2027, pelo próprio portal.</p></details>
        <details class="faq"><summary>Como atualizo meu endereço ou telefone?</summary><p>Em Meu perfil → Editar dados. As mudanças ficam salvas neste navegador.</p></details>`)}
    </div>
  </div>`;
}

function settings() {
  const sw = (key, title, desc, icon) => `<div class="switch-row"><span class="item-icon">${icon}</span><span class="item-main"><strong>${title}</strong><small>${desc}</small></span>
    <label class="switch"><input type="checkbox" data-setting="${key}" ${state.settings[key] ? "checked" : ""} aria-label="${title}"><span></span></label></div>`;
  return `
  ${heading("Configurações", "Preferências do portal. Ficam salvas neste navegador.")}
  <div class="grid two-col">
    <div>
      ${panel("Notificações", sw("email", "Avisos por e-mail", "Receber comunicados no e-mail institucional", "✉") + sw("push", "Notificações do portal", "Mostrar o contador de avisos não lidos", "◉") + sw("examReminder", "Lembrete de provas", "Avisar 3 dias antes de cada prova", "✎"))}
      ${panel("Acessibilidade", sw("largeText", "Texto maior", "Aumenta o tamanho de todos os textos", "A") + sw("reduceMotion", "Reduzir animações", "Desliga transições e movimentos", "◐"))}
    </div>
    <div>
      ${panel("Conta", `
        <div class="switch-row"><span class="item-icon">⌘</span><span class="item-main"><label class="field-label" for="langSel">Idioma</label>
          <select id="langSel" class="form-control" data-setting="language"><option value="pt-BR" ${state.settings.language === "pt-BR" ? "selected" : ""}>Português (Brasil)</option><option value="en" ${state.settings.language === "en" ? "selected" : ""}>English (em breve)</option><option value="es" ${state.settings.language === "es" ? "selected" : ""}>Español (em breve)</option></select></span></div>
        <div class="list">
          <button class="list-item" data-action="change-password"><span class="item-icon">⚿</span><span class="item-main"><strong>Alterar senha</strong><small>Última alteração há 4 meses</small></span><span class="item-side">→</span></button>
          <button class="list-item" data-action="edit-profile"><span class="item-icon">✎</span><span class="item-main"><strong>Atualizar dados de contato</strong><small>E-mail pessoal, telefone e endereço</small></span><span class="item-side">→</span></button>
          <button class="list-item" data-action="reset-data"><span class="item-icon">↺</span><span class="item-main"><strong>Restaurar dados de exemplo</strong><small>Apaga edições, solicitações e preferências salvas</small></span><span class="item-side">→</span></button>
          <button class="list-item" data-action="logout"><span class="item-icon">⇥</span><span class="item-main"><strong>Sair do portal</strong><small>Encerrar a sessão</small></span><span class="item-side">→</span></button>
        </div>`)}
    </div>
  </div>`;
}

const pages = {
  home: ["Visão geral", home],
  profile: ["Meu perfil", profile],
  address: ["Endereço acadêmico", address],
  courses: ["Meus cursos", courses],
  course: ["Engenharia de Software", course],
  finance: ["Financeiro", finance],
  calendar: ["Calendário", calendar],
  documents: ["Documentos", documents],
  notifications: ["Notificações", notificationsPage],
  support: ["Central de atendimento", support],
  settings: ["Configurações", settings],
};

/* ==========================================================================
   Modais
   ========================================================================== */
const modal = $("#modal");
const modalDialog = $(".modal-dialog", modal);
let lastFocus = null;

function openModal(title, html, wide = false) {
  if (modal.hidden) lastFocus = document.activeElement;
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = html;
  modalDialog.classList.toggle("wide", wide);
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalDialog.scrollTop = 0;
  modalDialog.focus();
}
function closeModal() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function profileCardModal() {
  openModal("Ficha do aluno", `
    <div class="profile-sheet">
      <button class="photo-btn" data-action="photo-menu" aria-label="Foto de perfil: ver ou trocar"><img class="profile-photo" src="${photoSrc()}" alt="Foto de ${esc(student.name)}"></button>
      <div><h3 class="profile-name">${esc(student.name.toUpperCase())}</h3><p>RA ${student.ra} • ${CURRENT.n}º período</p>${pill(["● Matrícula ativa", "ok"])}</div>
    </div>
    <div class="field-grid" style="margin-top:1.3rem">
      ${field("RA", student.ra)}
      ${field("CPF", info(student.cpf))}
      ${field("RG", info(student.rg))}
      ${field("Data de nascimento", info(student.birth))}
      ${field("E-mail", info(student.email))}
      ${field("Celular / WhatsApp", info(student.phone))}
      ${field("Endereço", esc(fullAddress()), true)}
    </div>
    <div class="modal-actions">
      <a class="btn btn-ghost" href="${AVA_URL}" target="_blank" rel="noopener">◈ AVA Uniube ↗</a>
      <button class="btn btn-ghost" data-action="edit-profile">✎ Editar dados</button>
      <button class="btn btn-primary" data-page="profile">Ver perfil completo →</button>
    </div>`);
}

function photoModal() {
  openModal(student.name, `<img class="photo-full" src="${photoSrc()}" alt="Foto de ${esc(student.name)}">
    <div class="modal-actions">
      ${student.photo ? `<button class="btn btn-ghost" data-action="remove-photo">✕ Remover foto</button>` : ""}
      <button class="btn btn-primary" data-action="upload-photo">▣ ${student.photo ? "Trocar foto" : "Enviar foto"}</button>
    </div>`);
}

// Lê a imagem escolhida, reduz para 480 px e salva no navegador
function uploadPhoto() {
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = "image/*";
  picker.addEventListener("change", () => {
    const file = picker.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const size = 480, side = Math.min(img.width, img.height);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(img.src);
      student.photo = canvas.toDataURL("image/jpeg", 0.85);
      store.set("photo", student.photo);
      rerender();
      showToast("Foto de perfil atualizada.");
    };
    img.onerror = () => showToast("Não foi possível ler esta imagem.");
    img.src = URL.createObjectURL(file);
  });
  picker.click();
}

function editProfileModal() {
  const a = student.address;
  const input = (name, label, value, opts = {}) =>
    `<div class="${opts.full ? "full" : ""}"><label class="field-label" for="ed-${name}">${label}</label><input id="ed-${name}" name="${name}" type="${opts.type || "text"}" class="form-control" value="${esc(value)}"${opts.required ? " required" : ""}${opts.placeholder ? ` placeholder="${opts.placeholder}"` : ""}></div>`;
  openModal("Editar dados", `
    <form data-form="profile" class="form-grid">
      ${input("nickname", "Apelido", student.nickname, { full: true })}
      <div class="full"><label class="field-label" for="ed-description">Descrição</label><textarea id="ed-description" name="description" class="form-control" rows="2" placeholder="Fale um pouco sobre você">${esc(student.description)}</textarea></div>
      ${input("email", "E-mail", student.email, { full: true, type: "email", required: true })}
      ${input("phone", "Celular", student.phone, { required: true })}
      ${input("whatsapp", "WhatsApp", student.whatsapp)}
      ${input("landline", "Telefone fixo", student.landline, { placeholder: "(34) 0000-0000" })}
      ${input("emergency", "Contato de emergência", student.emergency, { placeholder: "Nome — telefone" })}
      ${input("cpf", "CPF", student.cpf, { placeholder: "000.000.000-00" })}
      ${input("rg", "RG", student.rg)}
      ${input("birth", "Data de nascimento", student.birth, { placeholder: "dd/mm/aaaa" })}
      ${input("cep", "CEP", a.cep, { required: true })}
      ${input("street", "Endereço", a.street, { full: true, required: true })}
      ${input("number", "Número", a.number, { required: true })}
      ${input("complement", "Complemento", a.complement)}
      ${input("district", "Bairro", a.district, { required: true })}
      ${input("city", "Cidade", a.city, { required: true })}
      ${input("uf", "UF", a.uf, { required: true })}
      <p class="doc-note full">Os dados ficam salvos só neste navegador. Se este site for publicado na internet, evite preencher CPF e RG.</p>
      <div class="full modal-actions" style="margin-top:0"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancelar</button><button class="btn btn-primary" type="submit">Salvar alterações</button></div>
    </form>`);
}

function eventModal(e) {
  const t = EVENT_TYPES[e.type];
  let actions = "";
  if (e.period) actions += `<button class="btn btn-ghost" data-action="open-subject" data-period="${e.period}" data-index="${e.subject}">Ver disciplina</button>`;
  if (e.installment) actions += `<button class="btn btn-ghost" data-action="open-receipt" data-id="${e.installment}">Ver comprovante</button>`;
  if (e.type === "prova" && e.date >= TODAY) actions += `<button class="btn btn-primary" data-action="remind" data-id="${e.id}">◷ Lembrar-me</button>`;
  openModal(e.title, `
    <p><span class="pill" style="box-shadow:inset 0 0 0 1px ${t.color}">${t.icon} ${t.label.replace(/s$/, "")}</span>${e.highlight ? ` <span class="pill pending">Prova marcada</span>` : ""}</p>
    <div class="field-grid">
      ${field("Data", cap(fmtLong(e.date)), true)}
      ${field("Detalhes", esc(e.detail), true)}
      ${e.date >= TODAY ? field("Quando", daysUntil(e.date) === 0 ? "Hoje" : `Daqui a ${daysUntil(e.date)} dia(s)`) : field("Situação", "Já aconteceu")}
    </div>
    ${actions ? `<div class="modal-actions">${actions}</div>` : ""}`);
}

function subjectModal(pn, idx) {
  const p = periods[pn - 1], s = p.subjects[idx];
  if (p.status === "future") {
    openModal(s.name, `<div class="field-grid">${field("Período", `${p.n}º — ${p.term}`)}${field("Carga horária", `${s.ch} h`)}${field("Situação", "A cursar", true)}</div>
      <p class="doc-note">Professor, horário e ementa são publicados no início do semestre.</p>`);
    return;
  }
  openModal(s.name, `
    <div class="field-grid">
      ${field("Professor(a)", s.prof)}
      ${field("Período", `${p.n}º — ${p.term}`)}
      ${field("Carga horária", `${s.ch} h`)}
      ${field("Aula ao vivo", s.day || "Encerrada")}
      ${field(`N1 (${fmtDate(s.n1Date)})`, num(s.n1))}
      ${field(`N2 (${fmtDate(s.n2Date)})`, s.n2 == null ? (s.n2Date === KEY_EVENT.date ? "Prova presencial agendada" : "Agendada") : num(s.n2))}
      ${field("Média", s.n2 == null ? `${num(s.n1)} (parcial)` : num(finalGrade(s)))}
      ${field("Frequência", `${s.freq}%`)}
      ${field("Situação", pill(situation(s, p)), true)}
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" data-action="open-period" data-period="${p.n}" data-tab="materials">▧ Materiais</button>
      <button class="btn btn-primary" data-action="goto-date" data-date="${s.n2Date}">▦ ${s.n2 == null ? "Ver prova N2" : "Ver no calendário"}</button>
    </div>`);
}

function materialModal(pn, idx, kind) {
  const p = periods[pn - 1], s = p.subjects[idx];
  const [, label, icon] = MATERIALS.find(([k]) => k === kind);
  const desc = {
    plano: "Objetivos, ementa, conteúdo programático, critérios de avaliação e bibliografia da disciplina.",
    apostila: "Material didático completo do semestre, dividido em unidades.",
    exercicios: "Exercícios de fixação com gabarito comentado, por unidade.",
    gravacoes: "Gravações das aulas ao vivo, disponíveis no ambiente virtual.",
  }[kind];
  openModal(`${label} — ${s.name}`, `
    <p>${icon} ${desc}</p>
    <div class="field-grid">
      ${field("Disciplina", s.name)}${field("Professor(a)", s.prof)}
      ${field("Período", `${p.n}º — ${p.term}`)}${field("Formato", kind === "gravacoes" ? "Vídeo (streaming)" : "PDF")}
    </div>
    <div class="modal-actions"><button class="btn btn-primary" data-action="download" data-name="${label} — ${s.name}">↓ ${kind === "gravacoes" ? "Assistir" : "Baixar"}</button></div>`);
}

function receiptModal(id) {
  const i = installments.find((x) => x.id === id);
  openModal(`Mensalidade — ${i.ref}`, `
    <div class="field-grid">
      ${field("Aluno", esc(student.name))}${field("RA", student.ra)}
      ${field("Referência", `${i.ref} • parcela ${i.parcel}/6`)}${field("Semestre", `${i.term} (${i.period}º período)`)}
      ${field("Vencimento", fmtDate(i.due))}${field("Valor a pagar", money(i.dueValue))}
      ${field("Pago em", i.paid ? fmtDate(i.paid) : "—")}${field("Valor pago", i.paid ? money(i.value) : "—")}
      ${field("Situação", pill(installmentStatus(i)), true)}
    </div>
    <p class="doc-note">${i.file
      ? (i.paid ? "Declaração de quitação oficial emitida pela Uniube (arquivo PDF original)." : "Boleto desta parcela (arquivo PDF).")
      : i.paid ? "Resumo pessoal. O comprovante oficial desta parcela pode ser emitido no AVA Uniube." : "O boleto desta parcela fica disponível no AVA Uniube."}</p>
    <div class="modal-actions">
      ${i.file
        ? `<a class="btn btn-primary" href="${i.file}" target="_blank" rel="noopener">▤ ${i.paid ? "Abrir declaração de quitação" : "Abrir boleto"} (PDF)</a>`
        : `<a class="btn btn-primary" href="${AVA_URL}" target="_blank" rel="noopener">◈ ${i.paid ? "Emitir comprovante" : "Ver boleto"} no AVA ↗</a>`}
    </div>`);
}

const officialNote = `<p class="doc-note">Resumo pessoal, sem validade oficial. Documentos oficiais (declarações, histórico, boletos e comprovantes) são emitidos pela instituição no AVA Uniube.</p>`;

function statementModal() {
  openModal("Resumo de pagamentos", `
    <p>Resumo pessoal dos pagamentos de <strong>${esc(student.name)}</strong> (RA ${student.ra}) registrados neste painel:</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Semestre</th><th>Período</th><th>Parcelas</th><th class="num">Valor pago</th></tr></thead>
      <tbody>${TERMS.map((t) => { const it = installments.filter((i) => i.term === t); const pd = it.filter((i) => i.paid); return `<tr><td>${t}</td><td>${it[0].period}º</td><td>${pd.length}/${it.length} pagas</td><td class="num">${money(pd.reduce((a, i) => a + i.value, 0))}</td></tr>`; }).join("")}</tbody>
      <tfoot><tr><td colspan="3">Total</td><td class="num">${money(totalPaid)}</td></tr></tfoot>
    </table></div>
    ${officialNote}
    <div class="modal-actions"><a class="btn btn-ghost" href="${AVA_URL}" target="_blank" rel="noopener">◈ AVA Uniube ↗</a><button class="btn btn-primary" data-action="print">⎙ Imprimir resumo</button></div>`, true);
}

function docModal(id) {
  const d = docs.find((x) => x.id === id);
  const header = `<div class="field-grid three">${field("Aluno", esc(student.name))}${field("RA", student.ra)}${field("CPF", info(student.cpf))}${field("Nascimento", info(student.birth))}${field("Curso", student.course)}${field("Ingresso", student.entry)}${field("Situação", "Matrícula ativa")}</div>`;
  const printBtn = `<div class="modal-actions"><a class="btn btn-ghost" href="${AVA_URL}" target="_blank" rel="noopener">◈ Emitir oficial no AVA ↗</a><button class="btn btn-primary" data-action="print">⎙ Imprimir resumo</button></div>`;

  if (id === "historico") {
    const body = periods.filter((p) => p.status !== "future").map((p) => `
      <h3 class="doc-section-title">${p.n}º período — ${p.term} ${p.status === "current" ? "(em andamento)" : ""}</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Disciplina</th><th class="num">CH</th><th class="num">Média</th><th class="num">Freq.</th><th>Situação</th></tr></thead>
        <tbody>${p.subjects.map((s) => `<tr><td>${s.name}</td><td class="num">${s.ch} h</td><td class="num">${num(finalGrade(s))}</td><td class="num">${s.freq}%</td><td>${situation(s, p)[0]}</td></tr>`).join("")}</tbody>
      </table></div>`).join("");
    openModal("Histórico — resumo pessoal", `${header}${body}
      <div class="field-grid three" style="margin-top:1.2rem">
        ${field("Coeficiente de rendimento (CR)", num(cr(), 2))}
        ${field("Carga horária integralizada", `${DONE_CH} h de ${TOTAL_CH.toLocaleString("pt-BR")} h`)}
        ${field("Em curso", `${CURRENT_CH} h (${CURRENT.term})`)}
      </div>
      ${officialNote}${printBtn}`, true);
    return;
  }
  if (id === "reservista") {
    openModal("Certificado de reservista", `
      <p>Registro do documento militar entregue à secretaria no ato da matrícula.</p>
      <div class="field-grid">
        ${field("Aluno", esc(student.name))}${field("CPF", info(student.cpf))}
        ${field("Documento", "Certificado de Reservista")}${field("Situação militar", "Em dia")}
        ${field("Número do documento", info(""))}${field("Entregue em", "02/07/2025")}
        ${field("Conferido por", "Secretaria acadêmica")}${field("Situação no cadastro", pill(["Validado", "ok"]))}
      </div>
      ${demoNote("O portal guarda apenas o registro de entrega. O documento original é emitido pelas Forças Armadas e continua com o aluno.")}${printBtn}`);
    return;
  }
  if (id === "matricula") {
    openModal("Resumo da matrícula", `
      <div class="field-grid">
        ${field("Aluno", esc(student.name))}${field("RA", student.ra)}
        ${field("Curso", `${student.course} — ${student.degree}`)}${field("Modalidade", "EAD")}
        ${field("Período atual", `${CURRENT.n}º (${CURRENT.term})`)}${field("Previsão de conclusão", student.conclusion)}
      </div>
      ${officialNote}${printBtn}`);
    return;
  }
  openModal(d.title, `
    <div class="field-grid">
      ${field("Aluno", esc(student.name))}${field("RA", student.ra)}
      ${field("Documento", d.title)}${field("Descrição", d.desc)}
      ${field("Registro", d.date)}${field("Situação", pill(d.status))}
      ${id === "identidade" ? field("RG", info(student.rg)) + field("CPF", info(student.cpf)) : ""}
      ${id === "residencia" ? field("Endereço", esc(fullAddress()), true) : ""}
    </div>
    ${d.file
      ? `<p class="doc-note">Arquivo PDF original emitido pela Uniube.</p>
    <div class="modal-actions"><button class="btn btn-ghost" data-page="finance">＄ Ver no Financeiro</button><a class="btn btn-primary" href="${d.file}" target="_blank" rel="noopener">▤ Abrir PDF</a></div>`
      : `${demoNote("O portal guarda o registro de entrega. Para atualizar este documento, abra uma solicitação na central de atendimento.")}
    <div class="modal-actions"><button class="btn btn-ghost" data-page="support">Solicitar atualização</button></div>`}`);
}

function notificationModal(id) {
  const n = notifications.find((x) => x.id === id);
  state.read.add(id);
  store.set("read", [...state.read]);
  rerender();
  const goLabel = n.go.page ? `Abrir ${pages[n.go.page][0]}` : n.go.action === "goto-date" ? "Ver no calendário" : "Ver notas";
  openModal(n.title, `
    <p>${pill([n.cat, "info"])} <span style="color:var(--muted);font-size:.85rem">${fmtDate(n.date)}</span></p>
    <p>${esc(n.body)}</p>
    <div class="modal-actions"><button class="btn btn-primary" ${goAttrs(n.go)}>${goLabel} →</button></div>`);
}

/* ==========================================================================
   Render e navegação
   ========================================================================== */
const pageContent = $("#pageContent");

function render(page) {
  if (!pages[page]) page = "home";
  const changed = page !== state.page;
  state.page = page;
  closeModal();
  pageContent.innerHTML = pages[page][1]();
  $("#breadcrumbCurrent").textContent = pages[page][0];
  document.title = `${pages[page][0]} | Portal Acadêmico`;
  const navKey = page === "course" ? "courses" : page;
  $$(".nav-item[data-page], .mobile-nav [data-page]").forEach((b) => {
    const on = b.dataset.page === navKey;
    b.classList.toggle("active", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  document.body.classList.remove("sidebar-open");
  if (changed) window.scrollTo(0, 0);
  updateChrome();
}
const rerender = () => { const y = window.scrollY; render(state.page); window.scrollTo(0, y); };
const pageFromHash = () => location.hash.replace(/^#\/?/, "") || "home";
function navigate(page) {
  if (pageFromHash() === page) render(page);
  else location.hash = "#/" + page;
}
window.addEventListener("hashchange", () => render(pageFromHash()));

function updateChrome() {
  const unread = notifications.filter((n) => !state.read.has(n.id)).length;
  $$('[data-bind="unread"]').forEach((el) => (el.textContent = state.settings.push && unread ? unread : ""));
  $$('[data-bind="name"]').forEach((el) => (el.textContent = student.name));
  $$('[data-bind="first-name"]').forEach((el) => (el.textContent = student.firstName));
  $$('[data-bind="ra-label"]').forEach((el) => (el.textContent = `RA ${student.ra}`));
  const src = photoSrc();
  $$('[data-bind="photo"]').forEach((el) => { if (el.getAttribute("src") !== src) el.src = src; });
}

function applySettings() {
  document.documentElement.classList.toggle("large-text", !!state.settings.largeText);
  document.documentElement.classList.toggle("reduce-motion", !!state.settings.reduceMotion);
}

let toastTimer;
function showToast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

function gotoDate(iso) {
  state.calSelected = iso;
  state.calMonth = clampMonth(monthIdx(iso));
  state.calFilters = new Set(Object.keys(EVENT_TYPES));
  navigate("calendar");
}

/* ---------- Ações dos cliques ---------- */
const actions = {
  "close-modal": closeModal,
  "toggle-sidebar": () => document.body.classList.toggle("sidebar-open"),
  "close-sidebar": () => document.body.classList.remove("sidebar-open"),
  "open-profile-card": profileCardModal,
  "view-photo": photoModal,
  "edit-profile": editProfileModal,
  "goto-date": (el) => gotoDate(el.dataset.date),
  "open-period": (el) => {
    state.coursePeriod = +el.dataset.period;
    if (el.dataset.tab) state.courseTab = el.dataset.tab;
    navigate("course");
  },
  "course-period": (el) => {
    state.coursePeriod = +el.dataset.period;
    if (state.courseTab === "curriculum") state.courseTab = "subjects";
    rerender();
  },
  "course-tab": (el) => { state.courseTab = el.dataset.tab; rerender(); },
  "open-subject": (el) => subjectModal(+el.dataset.period, +el.dataset.index),
  "open-material": (el) => materialModal(+el.dataset.period, +el.dataset.index, el.dataset.kind),
  download: (el) => showToast(`“${el.dataset.name}” — download simulado (arquivo demonstrativo).`),
  "finance-term": (el) => { state.financeTerm = el.dataset.term; if (state.page !== "finance") navigate("finance"); else rerender(); },
  "open-receipt": (el) => receiptModal(+el.dataset.id),
  "finance-statement": statementModal,
  "cal-prev": () => { state.calMonth = clampMonth(state.calMonth - 1); rerender(); },
  "cal-next": () => { state.calMonth = clampMonth(state.calMonth + 1); rerender(); },
  "cal-month": (el) => { state.calMonth = clampMonth(+el.dataset.month); rerender(); },
  "cal-today": () => gotoDate(TODAY),
  "cal-day": (el) => { state.calSelected = el.dataset.date; rerender(); },
  "cal-filter": (el) => {
    const k = el.dataset.type;
    if (state.calFilters.has(k)) state.calFilters.delete(k); else state.calFilters.add(k);
    rerender();
  },
  "open-event": (el) => eventModal(events.find((e) => e.id === +el.dataset.id)),
  remind: (el) => {
    const e = events.find((x) => x.id === +el.dataset.id);
    showToast(`Lembrete criado para ${fmtDate(e.date)}: ${e.title}.`);
  },
  "open-doc": (el) => docModal(el.dataset.id),
  print: () => window.print(),
  "open-notification": (el) => notificationModal(+el.dataset.id),
  "read-all": () => {
    notifications.forEach((n) => state.read.add(n.id));
    store.set("read", [...state.read]);
    rerender();
    showToast("Todas as notificações foram marcadas como lidas.");
  },
  "open-ticket": (el) => {
    const t = state.tickets.find((x) => x.id === el.dataset.id);
    openModal(`Protocolo ${t.id}`, `<div class="field-grid">${field("Assunto", esc(t.topic))}${field("Prioridade", esc(t.priority))}${field("Aberto em", fmtDate(t.date))}${field("Situação", pill(["Em análise", "pending"]))}${field("Título", esc(t.title), true)}${field("Mensagem", esc(t.message), true)}</div>
      ${demoNote("Solicitação simulada — nenhuma mensagem foi enviada de verdade.")}`);
  },
  "photo-menu": photoModal,
  "upload-photo": () => { closeModal(); uploadPhoto(); },
  "remove-photo": () => {
    student.photo = "";
    store.set("photo", "");
    rerender();
    showToast("Foto removida.");
  },
  copy: async (el) => {
    try { await navigator.clipboard.writeText(el.dataset.text); showToast(`Copiado: ${el.dataset.text}`); }
    catch { showToast(el.dataset.text); }
  },
  "change-password": () => openModal("Alterar senha", `
    <form data-form="password" class="form-grid">
      <div class="full"><label class="field-label" for="pw0">Senha atual</label><input id="pw0" name="current" type="password" class="form-control" required autocomplete="current-password"></div>
      <div><label class="field-label" for="pw1">Nova senha</label><input id="pw1" name="next" type="password" class="form-control" required minlength="8" autocomplete="new-password"></div>
      <div><label class="field-label" for="pw2">Confirmar nova senha</label><input id="pw2" name="confirm" type="password" class="form-control" required minlength="8" autocomplete="new-password"></div>
      <p class="doc-note full">Mínimo de 8 caracteres. Nesta demonstração a senha não é salva em lugar nenhum.</p>
      <div class="full modal-actions" style="margin-top:0"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancelar</button><button class="btn btn-primary" type="submit">Salvar senha</button></div>
    </form>`),
  "reset-data": () => openModal("Restaurar dados de exemplo?", `
    <p>Isso apaga as edições do perfil, as solicitações, as notificações lidas e as preferências salvas neste navegador.</p>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">Cancelar</button><button class="btn btn-danger" data-action="confirm-reset">Restaurar</button></div>`),
  "confirm-reset": () => {
    ["profile", "profile-v2", "photo", "read", "tickets", "settings"].forEach((k) => { try { localStorage.removeItem("portal:" + k); } catch { /* ignora */ } });
    location.reload();
  },
  logout: () => openModal("Sair do portal?", `<p>Você será desconectado da área do estudante.</p>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">Cancelar</button><button class="btn btn-danger" data-action="confirm-logout">Sair</button></div>`),
  "confirm-logout": () => { closeModal(); navigate("home"); showToast("Sessão encerrada (simulação). Você continua vendo o portal de demonstração."); },
  privacy: () => openModal("Privacidade", `<p>Este é um painel pessoal. As alterações que você faz (perfil, foto, solicitações e preferências) ficam salvas apenas neste navegador, sem envio para nenhum servidor.</p>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="reset-data">Apagar dados salvos</button></div>`),
  accessibility: () => openModal("Acessibilidade", `<p>Você pode aumentar o texto e reduzir animações em Configurações. O portal funciona com teclado (Tab, Enter e Esc) e leitores de tela.</p>
    <div class="modal-actions"><button class="btn btn-primary" data-page="settings">Abrir configurações →</button></div>`),
};

document.addEventListener("click", (e) => {
  // Links normais (PDF, AVA) abrem sem acionar a linha/cartão em volta
  if (e.target.closest("a[href]:not([data-action]):not([data-page])")) return;
  const pageEl = e.target.closest("[data-page]");
  if (pageEl) { e.preventDefault(); navigate(pageEl.dataset.page); return; }
  const el = e.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.action];
  if (fn) { e.preventDefault(); fn(el, e); }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); document.body.classList.remove("sidebar-open"); }
  // Linhas de tabela clicáveis também abrem com Enter
  if (e.key === "Enter" && e.target.matches("tr[data-action]")) e.target.click();
});

/* ---------- Formulários ---------- */
const forms = {
  profile(f) {
    const v = Object.fromEntries([...new FormData(f)].map(([k, val]) => [k, String(val).trim()]));
    const saved = {
      nickname: v.nickname, description: v.description, email: v.email, phone: v.phone, whatsapp: v.whatsapp,
      landline: v.landline, emergency: v.emergency, cpf: v.cpf, rg: v.rg, birth: v.birth,
      address: { street: v.street, number: v.number, complement: v.complement, district: v.district, city: v.city, uf: v.uf.toUpperCase(), cep: v.cep },
    };
    Object.assign(student, saved);
    store.set("profile-v2", saved);
    rerender();
    showToast("Dados atualizados com sucesso.");
  },
  support(f) {
    const v = Object.fromEntries(new FormData(f));
    if (!v.title.trim() || !v.message.trim()) { showToast("Preencha o título e a mensagem."); return; }
    const ticket = { id: `${new Date().getFullYear()}${String(Math.floor(Math.random() * 1e6)).padStart(6, "0")}`, topic: v.topic, priority: v.priority, title: v.title.trim(), message: v.message.trim(), date: TODAY };
    state.tickets.unshift(ticket);
    store.set("tickets", state.tickets);
    rerender();
    showToast(`Solicitação enviada! Protocolo ${ticket.id} (simulação).`);
  },
  password(f) {
    const v = Object.fromEntries(new FormData(f));
    if (v.next !== v.confirm) { showToast("A confirmação não confere com a nova senha."); return; }
    closeModal();
    showToast("Senha alterada (simulação).");
  },
};
document.addEventListener("submit", (e) => {
  const f = e.target.closest("form[data-form]");
  if (!f) return;
  e.preventDefault();
  forms[f.dataset.form](f);
});

/* ---------- Configurações ---------- */
document.addEventListener("change", (e) => {
  const el = e.target.closest("[data-setting]");
  if (!el) return;
  const key = el.dataset.setting;
  state.settings[key] = el.type === "checkbox" ? el.checked : el.value;
  store.set("settings", state.settings);
  applySettings();
  updateChrome();
  if (key === "language" && el.value !== "pt-BR") showToast("Tradução ainda não disponível — o portal continua em português.");
  else showToast("Preferência salva.");
});

/* ---------- Início ---------- */
applySettings();
render(pageFromHash());
