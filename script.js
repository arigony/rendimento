const reactions = [
  {
    id: "aspirin",
    name: "Ácido acetilsalicílico",
    productName: "Ácido acetilsalicílico",
    productMW: 180.16,
    productCoeff: 1,
    equation: "ácido salicílico + anidrido acético → ácido acetilsalicílico + ácido acético",
    context: "Na bancada, a turma pesa o ácido salicílico, mede o anidrido acético e depois compara a massa obtida após recristalização com a massa teórica esperada.",
    isolatedDefault: 2.88,
    reagents: [
      { id: "salicylic", name: "Ácido salicílico", amountType: "mass", unit: "g", amountLabel: "Massa pesada", defaultAmount: 2.76, min: 0, max: 6, step: 0.01, molarMass: 138.12, coefficient: 1, note: "Sólido pesado diretamente na balança." },
      { id: "anhydride", name: "Anidrido acético", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 5.0, min: 0, max: 10, step: 0.1, molarMass: 102.09, density: 1.08, coefficient: 1, note: "Líquido medido em proveta ou seringa graduada." }
    ]
  },
  {
    id: "acetanilide",
    name: "Acetanilida",
    productName: "Acetanilida",
    productMW: 135.17,
    productCoeff: 1,
    equation: "anilina + anidrido acético → acetanilida + ácido acético",
    context: "Após aquecimento e recristalização, o grupo verifica se a massa de acetanilida obtida condiz com a quantidade de anilina e agente acetilante utilizados.",
    isolatedDefault: 2.37,
    reagents: [
      { id: "aniline", name: "Anilina", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 2.0, min: 0, max: 6, step: 0.1, molarMass: 93.13, density: 1.02, coefficient: 1, note: "Líquido aromático medido em mL." },
      { id: "anhydride2", name: "Anidrido acético", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 3.0, min: 0, max: 8, step: 0.1, molarMass: 102.09, density: 1.08, coefficient: 1, note: "Agente acetilante em leve excesso." }
    ]
  },
  {
    id: "mdinitrobenzene",
    name: "m-Dinitrobenzeno",
    productName: "m-Dinitrobenzeno",
    productMW: 168.11,
    productCoeff: 1,
    equation: "nitrobenzeno + HNO₃ → m-dinitrobenzeno + H₂O (em meio de H₂SO₄)",
    context: "No capelo, a turma mede nitrobenzeno e ácido nítrico. A comparação visual ajuda a discutir por que o substrato orgânico costuma controlar o rendimento teórico.",
    isolatedDefault: 2.95,
    reagents: [
      { id: "nitrobenzene", name: "Nitrobenzeno", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 2.5, min: 0, max: 6, step: 0.1, molarMass: 123.11, density: 1.20, coefficient: 1, note: "Substrato orgânico que frequentemente guia a estequiometria." },
      { id: "nitric", name: "Ácido nítrico concentrado", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 4.0, min: 0, max: 10, step: 0.1, molarMass: 63.01, density: 1.41, coefficient: 1, note: "Mistura nitrante geralmente usada em excesso." }
    ]
  },
  {
    id: "neopentyl-acetate",
    name: "Acetato de neopentila",
    productName: "Acetato de neopentila",
    productMW: 130.19,
    productCoeff: 1,
    equation: "álcool neopentílico + ácido acético ⇌ acetato de neopentila + água",
    context: "Na esterificação de Fischer, ambos os reagentes são líquidos e o aluno precisa usar densidade para transformar volume em massa antes de calcular mols.",
    isolatedDefault: 2.33,
    reagents: [
      { id: "neopentyl", name: "Álcool neopentílico", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 3.0, min: 0, max: 7, step: 0.1, molarMass: 88.15, density: 0.81, coefficient: 1, note: "Álcool orgânico principal da esterificação." },
      { id: "acetic", name: "Ácido acético glacial", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 4.0, min: 0, max: 10, step: 0.1, molarMass: 60.05, density: 1.05, coefficient: 1, note: "Ácido líquido medido em proveta." }
    ]
  },
  {
    id: "dibenzalacetone",
    name: "Dibenzalacetona",
    productName: "Dibenzalacetona",
    productMW: 234.30,
    productCoeff: 1,
    equation: "2 benzaldeído + acetona → dibenzalacetona + 2 H₂O",
    context: "Na condensação aldólica, a estequiometria 2:1 é decisiva. O estudante percebe que não basta comparar mols brutos; é preciso dividir pelo coeficiente.",
    isolatedDefault: 2.39,
    reagents: [
      { id: "benzaldehyde", name: "Benzaldeído", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 3.2, min: 0, max: 8, step: 0.1, molarMass: 106.12, density: 1.04, coefficient: 2, note: "Atenção: entra com coeficiente estequiométrico 2." },
      { id: "acetone", name: "Acetona", amountType: "volume", unit: "mL", amountLabel: "Volume medido", defaultAmount: 1.0, min: 0, max: 4, step: 0.05, molarMass: 58.08, density: 0.79, coefficient: 1, note: "Segundo reagente da condensação, com coeficiente 1." }
    ]
  }
];

const challengeQuestions = [
  {
    title: "Desafio 1 — Aspirina na bancada",
    prompt: "Você pesou 2,76 g de ácido salicílico e mediu 5,0 mL de anidrido acético (densidade 1,08 g/mL). Foram isolados 2,88 g de ácido acetilsalicílico. Qual foi o rendimento percentual?",
    options: ["53,3%", "66,7%", "80,0%", "94,5%"],
    correct: 2,
    explanation: "5,0 mL × 1,08 = 5,40 g de anidrido acético. Mols: 2,76/138,12 = 0,0200 mol de ácido salicílico e 5,40/102,09 = 0,0529 mol de anidrido. O limitante é o ácido salicílico. Massa teórica = 0,0200 × 180,16 = 3,60 g. Rendimento = 2,88/3,60 × 100 = 80,0%."
  },
  {
    title: "Desafio 2 — Acetanilida após recristalização",
    prompt: "Foram usados 2,0 mL de anilina (densidade 1,02 g/mL) e 3,0 mL de anidrido acético (densidade 1,08 g/mL). A massa obtida de acetanilida foi 2,37 g. Qual foi o rendimento?",
    options: ["58,9%", "71,2%", "80,0%", "92,4%"],
    correct: 2,
    explanation: "Massa da anilina = 2,04 g e massa do anidrido = 3,24 g. Mols: anilina 2,04/93,13 = 0,0219 mol; anidrido 3,24/102,09 = 0,0317 mol. Limitante: anilina. Massa teórica = 0,0219 × 135,17 = 2,96 g. Rendimento = 2,37/2,96 × 100 = 80,0%."
  },
  {
    title: "Desafio 3 — Nitração do nitrobenzeno",
    prompt: "A turma mediu 2,5 mL de nitrobenzeno (densidade 1,20 g/mL). A mistura nitrante estava em excesso. Foram obtidos 2,95 g de m-dinitrobenzeno. Qual foi o rendimento percentual?",
    options: ["48,7%", "60,5%", "72,0%", "88,9%"],
    correct: 2,
    explanation: "Massa do nitrobenzeno = 3,00 g. Mols = 3,00/123,11 = 0,02437 mol. Como a mistura nitrante está em excesso, o nitrobenzeno limita. Massa teórica = 0,02437 × 168,11 = 4,10 g. Rendimento = 2,95/4,10 × 100 = 72,0%."
  },
  {
    title: "Desafio 4 — Esterificação para acetato de neopentila",
    prompt: "Uma equipe mediu 3,0 mL de álcool neopentílico (densidade 0,81 g/mL) e 4,0 mL de ácido acético glacial (densidade 1,05 g/mL). A massa obtida de acetato de neopentila foi 2,33 g. Qual foi o rendimento?",
    options: ["41,8%", "64,9%", "76,3%", "91,1%"],
    correct: 1,
    explanation: "Massa do álcool = 2,43 g; massa do ácido = 4,20 g. Mols: 2,43/88,15 = 0,02757 mol e 4,20/60,05 = 0,06994 mol. Limitante: álcool neopentílico. Massa teórica = 0,02757 × 130,19 = 3,59 g. Rendimento = 2,33/3,59 × 100 = 64,9%."
  },
  {
    title: "Desafio 5 — Dibenzalacetona e proporção 2:1",
    prompt: "Foram medidos 3,2 mL de benzaldeído (densidade 1,04 g/mL) e 1,0 mL de acetona (densidade 0,79 g/mL). A massa isolada de dibenzalacetona foi 2,39 g. Considerando 2 benzaldeídos : 1 acetona, qual foi o rendimento percentual?",
    options: ["54,0%", "67,8%", "75,0%", "96,2%"],
    correct: 2,
    explanation: "Massa do benzaldeído = 3,328 g; massa da acetona = 0,79 g. Mols: 3,328/106,12 = 0,03136 mol e 0,79/58,08 = 0,01360 mol. Extensão reacional: benzaldeído = 0,03136/2 = 0,01568; acetona = 0,01360/1 = 0,01360. Limitante: acetona. Massa teórica = 0,01360 × 234,30 = 3,19 g. Rendimento = 2,39/3,19 × 100 = 75,0%."
  }
];

const RANK_KEY = "ranking-rendimento-organica-v4";
const state = {
  selectedId: reactions[0].id,
  processStep: 0,
  challengeIndex: -1,
  challengeScore: 0,
  challengeTime: 140,
  timerId: null,
  challengeName: "",
  answeredCurrent: false
};

const reactionSelect = document.getElementById("reactionSelect");
const productName = document.getElementById("productName");
const reactionContext = document.getElementById("reactionContext");
const equationChip = document.getElementById("equationChip");
const benchControls = document.getElementById("benchControls");
const limitHeadline = document.getElementById("limitHeadline");
const barArena = document.getElementById("barArena");
const insightGrid = document.getElementById("insightGrid");
const processTabs = document.getElementById("processTabs");
const processStage = document.getElementById("processStage");
const isolatedMass = document.getElementById("isolatedMass");
const calcYieldBtn = document.getElementById("calcYieldBtn");
const loadDefaultBtn = document.getElementById("loadDefaultBtn");
const yieldVisual = document.getElementById("yieldVisual");
const yieldExplain = document.getElementById("yieldExplain");
const theoreticalMassMini = document.getElementById("theoreticalMassMini");
const limitingMini = document.getElementById("limitingMini");
const quickQuizOptions = document.getElementById("quickQuizOptions");
const quickQuizFeedback = document.getElementById("quickQuizFeedback");
const studentName = document.getElementById("studentName");
const startChallengeBtn = document.getElementById("startChallengeBtn");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const resetChallengeBtn = document.getElementById("resetChallengeBtn");
const challengeScore = document.getElementById("challengeScore");
const challengeTime = document.getElementById("challengeTime");
const challengeProgress = document.getElementById("challengeProgress");
const challengeTitle = document.getElementById("challengeTitle");
const challengePrompt = document.getElementById("challengePrompt");
const challengeOptions = document.getElementById("challengeOptions");
const challengeFeedback = document.getElementById("challengeFeedback");
const rankingList = document.getElementById("rankingList");

function fmt(value, decimals = 2) {
  return Number(value).toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function currentReaction() {
  return reactions.find((item) => item.id === state.selectedId);
}

function reagentState(reagent) {
  const amount = Number(reagent.currentAmount ?? reagent.defaultAmount ?? 0);
  const mass = reagent.amountType === "volume" ? amount * reagent.density : amount;
  const moles = reagent.molarMass ? mass / reagent.molarMass : 0;
  const reactive = reagent.coefficient ? moles / reagent.coefficient : 0;
  return { ...reagent, currentAmount: amount, mass, moles, reactive };
}

function reactionState() {
  const reaction = currentReaction();
  const reagents = reaction.reagents.map(reagentState);
  const limiting = reagents.reduce((min, item) => item.reactive < min.reactive ? item : min, reagents[0]);
  const theoreticalMoles = limiting.reactive * reaction.productCoeff;
  const theoreticalMass = theoreticalMoles * reaction.productMW;
  const maxReactive = Math.max(...reagents.map(item => item.reactive), 0.00001);
  return { reaction, reagents, limiting, theoreticalMoles, theoreticalMass, maxReactive };
}

function hydrateDefaults() {
  reactions.forEach((reaction) => {
    reaction.reagents.forEach((reagent) => { reagent.currentAmount = reagent.defaultAmount; });
  });
}

function renderSelect() {
  reactionSelect.innerHTML = reactions.map(item => `<option value="${item.id}">${item.name}</option>`).join("");
  reactionSelect.value = state.selectedId;
}

function renderExperiment() {
  const reaction = currentReaction();
  productName.textContent = reaction.productName;
  reactionContext.textContent = reaction.context;
  equationChip.textContent = reaction.equation;
  isolatedMass.value = reaction.isolatedDefault;
  renderBench();
  renderBars();
  renderProcess();
  renderMiniMetrics();
  resetYield();
}

function renderBench() {
  const { reagents } = reactionState();
  benchControls.innerHTML = reagents.map((reagent) => `
    <article class="reagent-card">
      <div class="reagent-top">
        <div>
          <strong>${reagent.name}</strong>
          <p>${reagent.note}</p>
        </div>
        <div class="badge">${reagent.amountType === "volume" ? `ρ = ${fmt(reagent.density, 2)} g/mL` : "medido em massa"}</div>
      </div>
      <label class="field-label" for="rng-${reagent.id}">${reagent.amountLabel}</label>
      <div class="control-row">
        <input id="rng-${reagent.id}" class="react-control" data-id="${reagent.id}" type="range" min="${reagent.min}" max="${reagent.max}" step="${reagent.step}" value="${reagent.currentAmount}">
        <input id="num-${reagent.id}" class="react-control" data-id="${reagent.id}" type="number" min="${reagent.min}" max="${reagent.max}" step="${reagent.step}" value="${reagent.currentAmount}">
      </div>
      <div class="reagent-stats">
        <article><span>valor atual</span><strong>${fmt(reagent.currentAmount, reagent.step >= 0.1 ? 1 : 2)} ${reagent.unit}</strong></article>
        <article><span>massa</span><strong>${fmt(reagent.mass, 3)} g</strong></article>
        <article><span>mols</span><strong>${fmt(reagent.moles, 4)} mol</strong></article>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".react-control").forEach((input) => {
    input.addEventListener("input", handleReagentChange);
  });
}

function handleReagentChange(event) {
  const reagentId = event.target.dataset.id;
  const reaction = currentReaction();
  const reagent = reaction.reagents.find(item => item.id === reagentId);
  const value = Number(String(event.target.value).replace(",", "."));
  reagent.currentAmount = value;
  renderBench();
  renderBars();
  renderProcess();
  renderMiniMetrics();
  resetYield();
}

function renderBars() {
  const s = reactionState();
  limitHeadline.innerHTML = `
    <p class="kicker">Conclusão visual</p>
    <h3>${s.limiting.name} é o reagente limitante</h3>
    <p>A menor disponibilidade reacional é <strong>${fmt(s.limiting.reactive, 4)} mol-equivalente</strong>. Isso controla a quantidade máxima de <strong>${s.reaction.productName}</strong> que pode ser formada.</p>
  `;

  barArena.innerHTML = s.reagents.map((reagent) => {
    const width = Math.max(8, reagent.reactive / s.maxReactive * 100);
    const limiting = reagent.id === s.limiting.id;
    return `
      <article class="bar-card">
        <div class="bar-head">
          <div>
            <strong>${reagent.name}</strong>
            <p>${fmt(reagent.moles, 4)} mol ÷ coeficiente ${reagent.coefficient}</p>
          </div>
          <strong>${fmt(reagent.reactive, 4)} mol-eq</strong>
        </div>
        <div class="bar-track"><div class="bar-fill ${limiting ? "limitant" : ""}" style="width:${width}%"></div></div>
        <div class="bar-meta">
          <span class="pill">massa: ${fmt(reagent.mass, 3)} g</span>
          <span class="pill">MM: ${fmt(reagent.molarMass, 2)} g/mol</span>
          <span class="pill">${limiting ? "limita a reação" : "maior disponibilidade"}</span>
        </div>
      </article>
    `;
  }).join("");

  insightGrid.innerHTML = `
    <article><span>Mols teóricos</span><strong>${fmt(s.theoreticalMoles, 4)} mol</strong></article>
    <article><span>Massa teórica</span><strong>${fmt(s.theoreticalMass, 3)} g</strong></article>
    <article><span>Produto</span><strong>${s.reaction.productName}</strong></article>
  `;
}

function buildProcessSteps() {
  const s = reactionState();
  return [
    {
      title: "1. Medida na bancada",
      text: `O estudante parte das quantidades realmente medidas em aula. Para ${s.reaction.productName}, os reagentes escolhidos foram ${s.reagents.map(r => `${r.name}: ${fmt(r.currentAmount, r.step >= 0.1 ? 1 : 2)} ${r.unit}`).join(" e ")}.`,
      formula: "Dados experimentais → ponto de partida"
    },
    {
      title: "2. Conversão por densidade",
      text: s.reagents.map(r => r.amountType === "volume" ? `${r.name}: ${fmt(r.currentAmount, r.step >= 0.1 ? 1 : 2)} mL × ${fmt(r.density, 2)} g/mL = ${fmt(r.mass, 3)} g.` : `${r.name}: já foi medido diretamente em massa (${fmt(r.mass, 3)} g).`).join(" "),
      formula: "massa = volume × densidade"
    },
    {
      title: "3. Cálculo dos mols",
      text: s.reagents.map(r => `${r.name}: ${fmt(r.mass, 3)} ÷ ${fmt(r.molarMass, 2)} = ${fmt(r.moles, 4)} mol.`).join(" "),
      formula: "n = m ÷ MM"
    },
    {
      title: "4. Reagente limitante",
      text: s.reagents.map(r => `${r.name}: ${fmt(r.moles, 4)} ÷ ${r.coefficient} = ${fmt(r.reactive, 4)} mol-eq.`).join(" ") + ` A menor disponibilidade é a de ${s.limiting.name}.`,
      formula: "mols ÷ coeficiente estequiométrico"
    },
    {
      title: "5. Produto teórico",
      text: `Com ${fmt(s.theoreticalMoles, 4)} mol teóricos de ${s.reaction.productName}, a massa teórica máxima é ${fmt(s.theoreticalMass, 3)} g.`,
      formula: `${fmt(s.theoreticalMoles, 4)} × ${fmt(s.reaction.productMW, 2)} = ${fmt(s.theoreticalMass, 3)} g`
    },
    {
      title: "6. Rendimento percentual",
      text: "Por fim, a massa realmente isolada é comparada à massa teórica. Isso produz o rendimento percentual da síntese.",
      formula: "% rendimento = massa real ÷ massa teórica × 100"
    }
  ];
}

function renderProcess() {
  const steps = buildProcessSteps();
  if (state.processStep >= steps.length) state.processStep = 0;
  processTabs.innerHTML = steps.map((step, index) => `<button class="process-tab ${index === state.processStep ? "active" : ""}" data-step="${index}" type="button">${step.title}</button>`).join("");
  const current = steps[state.processStep];
  processStage.innerHTML = `<h3>${current.title}</h3><p>${current.text}</p><div class="formula">${current.formula}</div>`;
  document.querySelectorAll(".process-tab").forEach(btn => btn.addEventListener("click", () => {
    state.processStep = Number(btn.dataset.step);
    renderProcess();
  }));
}

function renderMiniMetrics() {
  const s = reactionState();
  theoreticalMassMini.textContent = `${fmt(s.theoreticalMass, 3)} g`;
  limitingMini.textContent = s.limiting.name;
}

function yieldTone(percent) {
  if (percent >= 80) return { cls: "good", label: "rendimento excelente" };
  if (percent >= 60) return { cls: "medium", label: "rendimento intermediário" };
  return { cls: "low", label: "rendimento baixo" };
}

function resetYield() {
  yieldVisual.className = "yield-visual empty";
  yieldVisual.innerHTML = 'Clique em <strong>Calcular rendimento</strong> para abrir o resultado.';
  yieldExplain.className = "yield-explain empty";
  yieldExplain.textContent = "Os detalhes do cálculo aparecerão aqui.";
}

function calculateYield() {
  const s = reactionState();
  const isolated = Number(String(isolatedMass.value).replace(",", "."));
  if (!Number.isFinite(isolated) || isolated < 0) {
    yieldVisual.className = "yield-visual empty";
    yieldVisual.textContent = "Digite uma massa válida do produto isolado.";
    yieldExplain.className = "yield-explain empty";
    yieldExplain.textContent = "Sem cálculo enquanto a massa final não for válida.";
    return;
  }
  const percent = s.theoreticalMass > 0 ? isolated / s.theoreticalMass * 100 : 0;
  const tone = yieldTone(percent);
  const width = Math.min(Math.max(percent, 0), 100);
  yieldVisual.className = "yield-visual";
  yieldVisual.innerHTML = `
    <p class="yield-big">${fmt(percent, 1)}%</p>
    <div class="yield-status ${tone.cls}">${tone.label}</div>
    <div class="yield-track"><div class="yield-fill ${tone.cls}" style="width:${width}%"></div></div>
    <div class="yield-cards">
      <article><span>Massa teórica</span><strong>${fmt(s.theoreticalMass, 3)} g</strong></article>
      <article><span>Massa isolada</span><strong>${fmt(isolated, 3)} g</strong></article>
      <article><span>Limitante</span><strong>${s.limiting.name}</strong></article>
    </div>
  `;
  yieldExplain.className = "yield-explain";
  yieldExplain.innerHTML = `
    <div class="explain-box">
      <strong>Como o cálculo foi obtido</strong>
      <ol>
        ${s.reagents.map(r => `<li><strong>${r.name}:</strong> ${r.amountType === "volume" ? `${fmt(r.currentAmount, r.step >= 0.1 ? 1 : 2)} mL × ${fmt(r.density, 2)} g/mL = ${fmt(r.mass, 3)} g` : `${fmt(r.mass, 3)} g já medidos`} ; mols = ${fmt(r.mass, 3)} ÷ ${fmt(r.molarMass, 2)} = ${fmt(r.moles, 4)} mol ; mol-eq = ${fmt(r.reactive, 4)}.</li>`).join("")}
        <li><strong>Reagente limitante:</strong> ${s.limiting.name}.</li>
        <li><strong>Massa teórica:</strong> ${fmt(s.theoreticalMoles, 4)} × ${fmt(s.reaction.productMW, 2)} = ${fmt(s.theoreticalMass, 3)} g.</li>
        <li><strong>Rendimento:</strong> (${fmt(isolated, 3)} ÷ ${fmt(s.theoreticalMass, 3)}) × 100 = <strong>${fmt(percent, 1)}%</strong>.</li>
      </ol>
    </div>
  `;
}

function setupQuickQuiz() {
  quickQuizOptions.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      quickQuizOptions.querySelectorAll("button").forEach(btn => btn.classList.remove("correct", "incorrect"));
      const selected = Number(button.dataset.quick);
      const correct = 1;
      if (selected === correct) {
        button.classList.add("correct");
        quickQuizFeedback.className = "quick-feedback success";
        quickQuizFeedback.innerHTML = "Correto. Em reações como a da dibenzalacetona, o passo decisivo é comparar <strong>mols ÷ coeficiente</strong>, não apenas os mols brutos.";
      } else {
        button.classList.add("incorrect");
        quickQuizOptions.querySelector(`[data-quick="${correct}"]`).classList.add("correct");
        quickQuizFeedback.className = "quick-feedback error";
        quickQuizFeedback.innerHTML = "Ainda não. A ideia correta é dividir os mols pelo coeficiente estequiométrico para comparar a disponibilidade reacional real.";
      }
    });
  });
}

function updateChallengeStats() {
  challengeScore.textContent = `${state.challengeScore} pts`;
  challengeTime.textContent = `${state.challengeTime} s`;
  const progress = Math.max(0, state.challengeIndex + (state.challengeIndex >= 0 ? 1 : 0));
  challengeProgress.textContent = `${Math.min(progress, challengeQuestions.length)}/${challengeQuestions.length}`;
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimer() {
  stopTimer();
  state.timerId = setInterval(() => {
    state.challengeTime -= 1;
    updateChallengeStats();
    if (state.challengeTime <= 0) {
      finishChallenge("Tempo encerrado.");
    }
  }, 1000);
}

function renderChallengeQuestion() {
  const q = challengeQuestions[state.challengeIndex];
  state.answeredCurrent = false;
  challengeTitle.textContent = q.title;
  challengePrompt.textContent = q.prompt;
  challengeOptions.innerHTML = q.options.map((option, index) => `<button type="button" class="challenge-option" data-option="${index}">${option}</button>`).join("");
  challengeFeedback.className = "challenge-feedback hidden";
  challengeFeedback.innerHTML = "";
  nextQuestionBtn.disabled = true;
  document.querySelectorAll(".challenge-option").forEach((btn) => {
    btn.addEventListener("click", () => handleChallengeAnswer(Number(btn.dataset.option)));
  });
  updateChallengeStats();
}

function handleChallengeAnswer(index) {
  if (state.answeredCurrent || state.challengeIndex < 0) return;
  state.answeredCurrent = true;
  const q = challengeQuestions[state.challengeIndex];
  const correct = index === q.correct;
  if (correct) {
    state.challengeScore += 20;
  }
  document.querySelectorAll(".challenge-option").forEach((btn) => {
    const optionIndex = Number(btn.dataset.option);
    if (optionIndex === q.correct) btn.classList.add("correct");
    if (optionIndex === index && !correct) btn.classList.add("incorrect");
    btn.disabled = true;
  });
  challengeFeedback.className = `challenge-feedback ${correct ? "success" : "error"}`;
  challengeFeedback.innerHTML = `${correct ? "Acertou." : `A correta era <strong>${q.options[q.correct]}</strong>.`}<br><br>${q.explanation}`;
  nextQuestionBtn.disabled = false;
  updateChallengeStats();
}

function medalFromScore(score) {
  if (score >= 100) return "🏆";
  if (score >= 80) return "🥇";
  if (score >= 60) return "🥈";
  if (score >= 40) return "🥉";
  return "🔬";
}

function readRanking() {
  try {
    return JSON.parse(localStorage.getItem(RANK_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeRanking(entry) {
  const ranking = readRanking();
  ranking.push(entry);
  ranking.sort((a, b) => b.score - a.score || b.timeLeft - a.timeLeft);
  localStorage.setItem(RANK_KEY, JSON.stringify(ranking.slice(0, 8)));
  renderRanking();
}

function renderRanking() {
  const ranking = readRanking();
  if (!ranking.length) {
    rankingList.innerHTML = `<li class="ranking-item"><div class="pos">—</div><div><strong>Nenhum resultado ainda</strong><div class="meta">Inicie o modo desafio para registrar a primeira pontuação.</div></div><strong>0 pts</strong></li>`;
    return;
  }
  rankingList.innerHTML = ranking.map((item, i) => `
    <li class="ranking-item">
      <div class="pos">${i + 1}</div>
      <div>
        <strong>${medalFromScore(item.score)} ${item.name}</strong>
        <div class="meta">${item.timeLeft}s restantes • ${item.date}</div>
      </div>
      <strong>${item.score} pts</strong>
    </li>
  `).join("");
}

function finishChallenge(prefix = "Desafio concluído.") {
  stopTimer();
  const name = state.challengeName || "Estudante";
  const message = `${prefix} ${name}, sua pontuação final foi <strong>${state.challengeScore} pts</strong> com <strong>${state.challengeTime} s</strong> restantes. Medalha: <strong>${medalFromScore(state.challengeScore)}</strong>.`;
  challengeTitle.textContent = "Resultado final";
  challengePrompt.innerHTML = message;
  challengeOptions.innerHTML = "";
  challengeFeedback.className = "challenge-feedback hidden";
  nextQuestionBtn.disabled = true;
  if (state.challengeIndex >= 0) {
    writeRanking({
      name,
      score: state.challengeScore,
      timeLeft: Math.max(0, state.challengeTime),
      date: new Date().toLocaleDateString("pt-BR")
    });
  }
  state.challengeIndex = -1;
  updateChallengeStats();
}

function startChallenge() {
  const name = (studentName.value || "").trim();
  state.challengeName = name || "Estudante";
  state.challengeIndex = 0;
  state.challengeScore = 0;
  state.challengeTime = 140;
  updateChallengeStats();
  renderChallengeQuestion();
  startTimer();
}

function nextQuestion() {
  if (state.challengeIndex < 0) return;
  if (state.challengeIndex === challengeQuestions.length - 1) {
    finishChallenge("Missão concluída.");
    return;
  }
  state.challengeIndex += 1;
  renderChallengeQuestion();
}

function resetChallenge() {
  stopTimer();
  state.challengeIndex = -1;
  state.challengeScore = 0;
  state.challengeTime = 140;
  state.challengeName = "";
  state.answeredCurrent = false;
  challengeTitle.textContent = "Pronto para jogar?";
  challengePrompt.innerHTML = 'Clique em <strong>Iniciar desafio</strong> para abrir as perguntas.';
  challengeOptions.innerHTML = "";
  challengeFeedback.className = "challenge-feedback hidden";
  nextQuestionBtn.disabled = true;
  updateChallengeStats();
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function init() {
  hydrateDefaults();
  renderSelect();
  renderExperiment();
  setupQuickQuiz();
  renderRanking();
  updateChallengeStats();
  setupReveal();

  reactionSelect.addEventListener("change", (event) => {
    state.selectedId = event.target.value;
    state.processStep = 0;
    renderExperiment();
  });

  calcYieldBtn.addEventListener("click", calculateYield);
  loadDefaultBtn.addEventListener("click", () => {
    isolatedMass.value = currentReaction().isolatedDefault;
    calculateYield();
  });
  startChallengeBtn.addEventListener("click", startChallenge);
  nextQuestionBtn.addEventListener("click", nextQuestion);
  resetChallengeBtn.addEventListener("click", resetChallenge);
}

init();
