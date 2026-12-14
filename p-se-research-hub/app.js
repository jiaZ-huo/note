const root = document.documentElement;
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const workflowData = [
  {
    kicker: "阶段 01 · 先定义，再检索",
    title: "建立磷硒问题矩阵",
    description:
      "把研究拆成作物与种质、环境与土壤、磷处理、硒处理、对照、测定终点和推断层级。边界先确定，后续检索和结论才不会被不同剂量、硒形态或组织口径混在一起。",
    deliverables: ["研究对象与基因型范围", "P × Se 处理矩阵", "主要与次要终点", "预期推断层级"],
    guardrail:
      "不能只写“低磷/高磷”或“施硒/不施硒”。实际剂量、形态、单位、施用方式和对照结构必须可追溯。"
  },
  {
    kicker: "阶段 02 · 把检索变成证据链",
    title: "检索、留痕与去重",
    description:
      "组合 Web of Science、Scopus、PubMed、CAB Abstracts、AGRIS 与中文数据库。每一条检索式、执行日期、字段范围、语种和导出文件都进入检索日志。",
    deliverables: ["完整检索式", "数据库与日期", "原始导出文件", "去重前后计数"],
    guardrail:
      "不要只保留主题词或搜索结果页。数据库不同会改变召回范围，检索过程必须可以重新执行。"
  },
  {
    kicker: "阶段 03 · 判断不是排序",
    title: "标题摘要与全文双阶段筛选",
    description:
      "两位评价者依据同一纳排标准独立判断，记录 Include、Exclude、Maybe 和互斥排除理由。AI 可以排序，但最终纳排必须由研究者确认。",
    deliverables: ["纳排标准", "双人筛选记录", "分歧裁决", "排除理由计数"],
    guardrail:
      "不能因为标题或摘要出现“磷硒”“协同”就直接纳入。还要核对是否有可提取的 P × Se 处理与定量终点。"
  },
  {
    kicker: "阶段 04 · 从一句话到一条证据",
    title: "提取设计、终点与不确定度",
    description:
      "对每个处理臂提取均值、SD/SE、样本量、单位、对照和统计模型。把浓度、吸收量、累积量、转运系数和产量分开记录。",
    deliverables: ["研究层级 ID", "处理臂与对照", "效应方向与幅度", "研究局限"],
    guardrail:
      "不能只抄作者结论。没有重复或不确定度时不能补造显著性；图中数值数字化也必须记录提取人和复核人。"
  },
  {
    kicker: "阶段 05 · 找出不可比的根源",
    title: "评价偏倚与可比性",
    description:
      "检查伪重复、处理混杂、无对照、单剂量、土壤背景缺失、检测限和硒形态鉴定。对营养液、温室、根箱和田间研究分别评价。",
    deliverables: ["设计偏倚检查", "测量与报告偏倚", "外推限制", "可合并性判断"],
    guardrail:
      "同一缩写 PUE 可能代表不同公式。同名指标若分母、系统尺度或单位不同，不能直接合并。"
  },
  {
    kicker: "阶段 06 · 先分层，再做模型",
    title: "描述统计与推断分析",
    description:
      "先按硒形态、磷水平、作物、组织和终点分层。种质数据再匹配区组、裂区、多环境或重复测量结构，选择描述统计、混合模型或 GGE。",
    deliverables: ["条件分层证据表", "指标公式与单位", "模型假设检查", "敏感性分析"],
    guardrail:
      "只有单位和设计可比时才使用效应量模型。GGE 只用于多环境矩阵，不能代替低/高养分处理的直接比较。"
  },
  {
    kicker: "阶段 07 · 让结论与证据同宽",
    title: "形成条件性结论",
    description:
      "按可直接支持、条件性支持、机制支持但效应不明、尚不能判断四级输出。明确写出作物、土壤、P/Se 条件、组织和外推限制。",
    deliverables: ["研究进展综合", "研究缺口", "可检验假设", "下一步试验建议"],
    guardrail:
      "不能把单篇研究写成普遍规律，也不能把“硒浓度高”直接等同于“硒累积量高”或“生物强化安全有效”。"
  }
];

const evidenceData = [
  {
    crop: "review",
    endpoints: ["uptake", "accumulation", "method"],
    label: "元素互作综述",
    context: "综述 · 植物硒吸收与元素互作",
    finding: "磷可同时影响土壤硒有效性与植物吸收；现有文献对方向并不一致。",
    boundary: "不能据此断言磷硒总是拮抗或促进。",
    source: "Zhou et al. 2020",
    url: "https://doi.org/10.3389/fpls.2020.586421"
  },
  {
    crop: "rice",
    endpoints: ["accumulation"],
    label: "水稻剂量响应",
    context: "溶液培养 × 土壤培养 · 多 Se/P 水平",
    finding: "适量硒促进水稻生长，过量可造成伤害；磷满足植物需要后可促进地上部硒累积。",
    boundary: "特定剂量关系不能外推到所有土壤、硒形态或基因型。",
    source: "Liu et al. 2004",
    url: "https://doi.org/10.1023/B:EGAH.0000039597.75201.57"
  },
  {
    crop: "rice",
    endpoints: ["uptake"],
    label: "OsPT2 转运证据",
    context: "水稻遗传与功能验证 · 缺磷/过表达/敲低",
    finding: "OsPT2 参与亚硒酸盐主动吸收，缺磷诱导该转运蛋白。",
    boundary: "主要针对水稻亚硒酸盐，不能直接外推到硒酸盐或田间籽粒硒。",
    source: "Zhang et al. 2014",
    url: "https://doi.org/10.1111/nph.12596"
  },
  {
    crop: "review",
    endpoints: ["uptake"],
    label: "OsPT8 异源表达",
    context: "转基因烟草 · 水稻 OsPT8 过表达",
    finding: "OsPT8 过表达可提高烟草磷和硒含量，支持磷转运系统的条件性参与。",
    boundary: "烟草结果不等于水稻田间表现，也不代表所有 PHT 家族成员同向作用。",
    source: "Song et al. 2017",
    url: "https://doi.org/10.1016/j.envexpbot.2017.02.011"
  },
  {
    crop: "wheat",
    endpoints: ["uptake", "accumulation"],
    label: "硒形态决定磷效应",
    context: "冬小麦 · 多磷水平 × 三种硒形态",
    finding: "亚硒酸盐处理下增磷降低根和地上部硒浓度与累积量，同时改变亚细胞分布与形态。",
    boundary: "不能把该结果直接写成所有硒形态、组织和总吸收均下降。",
    source: "Hu et al. 2023",
    url: "https://doi.org/10.1186/s12870-023-04227-6"
  },
  {
    crop: "wheat",
    endpoints: ["accumulation", "uptake"],
    label: "浓度、累积量与转运分离",
    context: "冬小麦根箱 · 多磷水平 × 施硒",
    finding: "增磷降低地上部硒浓度和迁移系数，但施硒条件下高磷可增加地上部硒累积量。",
    boundary: "不能只选浓度下降或累积量增加一项，必须同时交代生物量与单位。",
    source: "胡彩霞等 2023",
    url: "https://doi.org/10.11869/j.issn.1000-8551.2023.02.0379"
  },
  {
    crop: "chickpea",
    endpoints: ["germplasm"],
    label: "鹰嘴豆参考集",
    context: "288 份材料 · 两年低磷/高磷田间评价",
    finding: "可在低磷与高磷对照下结合产量、产量构成与磷利用效率识别候选材料。",
    boundary: "材料与阈值不能直接作为其他作物或地区的通用标准。",
    source: "Kumar et al. 2024",
    url: "https://doi.org/10.1017/S1479262124000236"
  },
  {
    crop: "maize",
    endpoints: ["germplasm"],
    label: "玉米多环境磷效率",
    context: "398 份材料 · 3 环境 × 2 磷处理 · 13 性状",
    finding: "磷吸收与分配等性状存在明显环境依赖，磷效率需要多环境评价。",
    boundary: "单地点单年表型不能代表广泛适应性，关联位点也不自动等于因果基因。",
    source: "Roller & Würschum 2025",
    url: "https://doi.org/10.1093/jxb/erae431"
  },
  {
    crop: "review",
    endpoints: ["method"],
    label: "GGE 多环境方法",
    context: "统计方法 · 多环境品种评价",
    finding: "GGE 可用于平均表现、稳定性与生态区分，但依赖合理的多环境设计和数据矩阵。",
    boundary: "一季一地的数据不能画成多环境稳定性，双标图靠近也不代表因果相似。",
    source: "Yan et al. 2000",
    url: "https://doi.org/10.2135/cropsci2000.403597x"
  },
  {
    crop: "review",
    endpoints: ["method"],
    label: "PRISMA 报告规范",
    context: "系统综述报告 · 检索、筛选、综合",
    finding: "应透明报告检索、筛选、偏倚评价、综合方法和证据确定性。",
    boundary: "遵循 PRISMA 不自动保证检索无偏或原始研究质量高。",
    source: "Page et al. 2021",
    url: "https://doi.org/10.1136/bmj.n71"
  }
];

const evidenceTemplates = {
  evidence:
    "record_id,citation_key,title,first_author,year,doi,url,language,source_type,study_design,crop_species,genotype,country,environment,soil_texture,soil_ph,available_p,se_form,p_levels,p_unit,se_levels,se_unit,duration,replicates,comparison,outcome_domain,outcome_metric,effect_direction,effect_size,uncertainty,interaction_tested,key_finding,evidence_limit,citation,notes\n",
  trial:
    "environment,site,year,design,block,plot_id,genotype,treatment,p_rate_kg_ha,se_rate_g_ha,se_form,replicate,yield_t_ha,biomass_t_ha,p_concentration_mg_kg,se_concentration_ug_kg,notes\n"
};

const state = {
  workflowStep: 0,
  toastTimer: null
};

function setTheme(theme) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem("pse-theme", theme);
  } catch {
    // The site still works when storage is blocked.
  }
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.setAttribute(
      "aria-label",
      theme === "dark" ? "切换到浅色主题" : "切换到深色主题"
    );
  }
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem("pse-theme");
  } catch {
    saved = null;
  }
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  setTheme(saved || preferred);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  window.clearTimeout(state.toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  state.toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

async function copyText(text) {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
}

function initCopyButtons() {
  document.addEventListener("click", async (event) => {
    const targetButton = event.target.closest("[data-copy-target]");
    const valueButton = event.target.closest("[data-copy-value]");
    if (!targetButton && !valueButton) return;

    let value = "";
    if (targetButton) {
      const target = document.getElementById(targetButton.dataset.copyTarget);
      value = target && "value" in target ? target.value : target?.textContent || "";
    } else {
      value = valueButton.dataset.copyValue || "";
    }

    const copied = await copyText(value.trim());
    showToast(copied ? "已复制到剪贴板" : "复制失败，请手动选择文本");
  });
}

function initNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  const navLinks = [...nav.querySelectorAll("a")];

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${visible.target.id}`
        );
      });
    },
    { rootMargin: "-28% 0px -60% 0px", threshold: [0, 0.2, 0.5] }
  );

  sections.forEach((section) => observer.observe(section));
}

function renderWorkflowStep(index) {
  const step = workflowData[index];
  if (!step) return;
  state.workflowStep = index;
  document.getElementById("step-kicker").textContent = step.kicker;
  document.getElementById("step-title").textContent = step.title;
  document.getElementById("step-description").textContent = step.description;
  const list = document.getElementById("step-deliverables");
  list.innerHTML = "";
  step.deliverables.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  document.getElementById("step-guardrail").textContent = step.guardrail;

  document.querySelectorAll(".workflow-step").forEach((button) => {
    const active = Number(button.dataset.step) === index;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function initWorkflow() {
  document.querySelectorAll(".workflow-step").forEach((button) => {
    button.addEventListener("click", () => {
      renderWorkflowStep(Number(button.dataset.step));
    });
  });
  renderWorkflowStep(0);

  document.getElementById("use-step-prompt").addEventListener("click", () => {
    const taskSelect = document.getElementById("task-type");
    taskSelect.value =
      state.workflowStep === 5 ? "germplasm" : "review";
    generatePrompt();
    document.getElementById("prompt-lab").scrollIntoView({
      behavior: motionQuery.matches ? "auto" : "smooth",
      block: "start"
    });
    showToast(`已载入“${workflowData[state.workflowStep].title}”方向`);
  });
}

function generatePrompt() {
  const task = document.getElementById("task-type").value;
  const crop = document.getElementById("crop-input").value.trim() || "待补充作物或种质";
  const pCondition = document.getElementById("p-input").value.trim() || "待补充磷处理";
  const seCondition = document.getElementById("se-input").value.trim() || "待补充硒处理";
  const outcomes = document.getElementById("outcome-input").value.trim() || "待补充关键终点";
  const dataPath = document.getElementById("data-input").value.trim();

  const taskInstructions = {
    review: [
      "先建立研究问题矩阵和证据提取口径，再综合已有研究。",
      "按作物、环境、磷水平、硒形态、组织和测定终点分层。",
      "区分单研究证据、跨研究综合判断和尚不能判断的问题。",
      "识别研究缺口，并提出可由新试验检验的假设。"
    ],
    search: [
      "写出中英文检索式、数据库、字段范围、语种、年份与执行日期。",
      "说明标题摘要和全文两阶段纳排标准及互斥排除理由。",
      "提供 PRISMA 计数结构，并标出需要人工裁决的记录。",
      "不要用搜索结果页替代原始文献和可追溯导出文件。"
    ],
    germplasm: [
      "先检查数据结构、处理标签、重复、区组、环境和单位。",
      "分别计算低养分表现、施肥响应性、养分获取效率、利用效率与跨环境稳定性。",
      "没有基因型×处理或环境重复时，只给描述统计，不生成显著性、遗传力或稳定性结论。",
      "按育种目标分别推荐材料，不用单一未经验证的排名替代。"
    ],
    design: [
      "给出 P、Se、基因型与环境的因子结构、随机化和重复方案。",
      "说明土壤背景、施用量、施用方式、取样组织和时间点。",
      "预先定义浓度、累积量、转运系数、产量和交互作用的统计模型。",
      "列出处理混杂、伪重复和检测限等风险及控制措施。"
    ]
  };

  const lines = [
    "$p-se-crop-germplasm-review",
    "",
    `研究任务：${taskInstructions[task][0]}`,
    `作物与种质：${crop}`,
    `磷处理边界：${pCondition}`,
    `硒处理边界：${seCondition}`,
    `关键终点：${outcomes}`,
    dataPath ? `数据文件：${dataPath}` : "",
    "",
    "执行要求：",
    ...taskInstructions[task].map((item, index) => `${index + 1}. ${item}`),
    "",
    "证据纪律：",
    "1. 不补造文献、作者、DOI、统计量或缺失数据。",
    "2. 不预设磷硒“促进”或“拮抗”，按条件分层判断。",
    "3. 区分浓度、累积量、吸收量、转运系数、产量与稳定性。",
    "4. 每个结论标明证据边界、不确定度及尚不能判断的内容。",
    "",
    "输出格式：",
    "1. 研究范围与操作性定义",
    "2. 工作步骤与所需材料",
    "3. 可复现的检索或分析方案",
    "4. 结构化证据/结果表",
    "5. 审慎结论、研究缺口与下一步验证"
  ].filter(Boolean);

  document.getElementById("prompt-output").value = lines.join("\n");
}

function downloadText(filename, content, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function initPromptLab() {
  const form = document.getElementById("prompt-form");
  form.addEventListener("input", generatePrompt);
  form.addEventListener("change", generatePrompt);
  form.addEventListener("submit", (event) => event.preventDefault());
  document.getElementById("generate-prompt").addEventListener("click", () => {
    generatePrompt();
    showToast("提示词已按当前研究边界更新");
  });
  document.getElementById("copy-prompt").addEventListener("click", async () => {
    const copied = await copyText(document.getElementById("prompt-output").value);
    showToast(copied ? "提示词已复制" : "复制失败，请手动选择文本");
  });
  document.getElementById("download-prompt").addEventListener("click", () => {
    downloadText("p-se-codex-prompt.txt", document.getElementById("prompt-output").value);
    showToast("提示词已下载");
  });
  generatePrompt();
}

function renderEvidence() {
  const query = document.getElementById("evidence-search").value.trim().toLowerCase();
  const crop = document.getElementById("crop-filter").value;
  const endpoint = document.getElementById("endpoint-filter").value;
  const body = document.getElementById("evidence-body");
  const filtered = evidenceData.filter((item) => {
    const searchable = [
      item.label,
      item.context,
      item.finding,
      item.boundary,
      item.source
    ]
      .join(" ")
      .toLowerCase();
    const queryMatch = !query || searchable.includes(query);
    const cropMatch = crop === "all" || item.crop === crop;
    const endpointMatch =
      endpoint === "all" || item.endpoints.includes(endpoint);
    return queryMatch && cropMatch && endpointMatch;
  });

  body.innerHTML = "";
  if (!filtered.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.textContent = "当前筛选条件下没有匹配记录。";
    row.appendChild(cell);
    body.appendChild(row);
  } else {
    filtered.forEach((item) => {
      const row = document.createElement("tr");
      const cellOne = document.createElement("td");
      const label = document.createElement("span");
      label.className = "study-label";
      label.textContent = item.label;
      const context = document.createElement("span");
      context.className = "study-context";
      context.textContent = item.context;
      cellOne.append(label, context);

      const cellTwo = document.createElement("td");
      cellTwo.textContent = item.finding;

      const cellThree = document.createElement("td");
      cellThree.textContent = item.boundary;

      const cellFour = document.createElement("td");
      const link = document.createElement("a");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = item.source;
      cellFour.appendChild(link);

      row.append(cellOne, cellTwo, cellThree, cellFour);
      body.appendChild(row);
    });
  }

  document.getElementById(
    "evidence-count"
  ).textContent = `显示 ${filtered.length} / ${evidenceData.length} 条条件化证据`;
}

function initEvidence() {
  ["evidence-search", "crop-filter", "endpoint-filter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderEvidence);
    document.getElementById(id).addEventListener("change", renderEvidence);
  });
  renderEvidence();
}

function setMeter(id, ratio) {
  const bar = document.getElementById(id);
  if (!bar) return;
  bar.style.width = `${Math.max(0, Math.min(100, ratio))}%`;
}

function parseNonnegative(id) {
  const field = document.getElementById(id);
  if (!field.value.trim()) return null;
  const value = Number(field.value);
  return Number.isFinite(value) && value >= 0 ? value : NaN;
}

function calculateMetrics(event) {
  event.preventDefault();
  const values = {
    yLow: parseNonnegative("yield-low"),
    yHigh: parseNonnegative("yield-high"),
    pLow: parseNonnegative("p-low"),
    pHigh: parseNonnegative("p-high"),
    seLow: parseNonnegative("se-low"),
    seHigh: parseNonnegative("se-high")
  };
  const error = document.getElementById("metric-error");
  error.textContent = "";

  if (Object.values(values).some((value) => Number.isNaN(value))) {
    error.textContent = "请输入非负数值，或在可选字段中留空。";
    return;
  }
  if (values.yLow === null || values.yHigh === null || values.yHigh === 0) {
    error.textContent = "相对产量需要低磷与足磷产量，且足磷产量必须大于 0。";
    return;
  }

  const relativeYield = values.yLow / values.yHigh;
  const response = (values.yHigh - values.yLow) / values.yLow;
  const relativeYieldEl = document.getElementById("relative-yield");
  const responseEl = document.getElementById("yield-response");
  relativeYieldEl.textContent = `${(relativeYield * 100).toFixed(1)}%`;
  responseEl.textContent =
    values.yLow === 0 ? "不可计算" : `${(response * 100).toFixed(1)}%`;
  setMeter("relative-yield-bar", relativeYield * 100);
  setMeter(
    "yield-response-bar",
    values.yLow === 0 ? 0 : Math.max(response * 100, 0)
  );

  const pEl = document.getElementById("p-ratio");
  if (values.pLow !== null && values.pHigh !== null && values.pHigh > 0) {
    const pRatio = values.pLow / values.pHigh;
    pEl.textContent = `${(pRatio * 100).toFixed(1)}%`;
    setMeter("p-ratio-bar", pRatio * 100);
  } else {
    pEl.textContent = "需要成对数据";
    setMeter("p-ratio-bar", 0);
  }

  const seEl = document.getElementById("se-ratio");
  if (values.seLow !== null && values.seHigh !== null && values.seHigh > 0) {
    const seRatio = values.seLow / values.seHigh;
    seEl.textContent = `${(seRatio * 100).toFixed(1)}%`;
    setMeter("se-ratio-bar", seRatio * 100);
  } else {
    seEl.textContent = "可选/缺失";
    setMeter("se-ratio-bar", 0);
  }

  const direction =
    relativeYield > 1
      ? "低磷产量高于足磷产量，应检查输入、试验异常或高磷抑制等可能性。"
      : `低磷产量为足磷的 ${(relativeYield * 100).toFixed(
          1
        )}%，增磷产量响应为 ${
          values.yLow === 0 ? "不可计算" : `${(response * 100).toFixed(1)}%`
        }。`;
  document.getElementById("metric-interpretation").innerHTML = `
    <strong>当前读数</strong>
    <p>${direction} 该读数只描述当前输入；高效种质还需结合重复、环境稳定性、产量水平与选择目标。</p>
  `;
  document.getElementById("metric-status").textContent = "已计算";
}

function initMetrics() {
  document.getElementById("metric-form").addEventListener("submit", calculateMetrics);
  document.getElementById("reset-metrics").addEventListener("click", () => {
    document.getElementById("metric-form").reset();
    ["relative-yield", "yield-response", "p-ratio", "se-ratio"].forEach(
      (id) => {
        document.getElementById(id).textContent = "—";
      }
    );
    ["relative-yield-bar", "yield-response-bar", "p-ratio-bar", "se-ratio-bar"].forEach(
      (id) => setMeter(id, 0)
    );
    document.getElementById("metric-status").textContent = "等待输入";
    document.getElementById("metric-error").textContent = "";
    document.getElementById("metric-interpretation").innerHTML = `
      <strong>解释边界</strong>
      <p>计算器只显示当前输入之间的关系。判断“高效种质”还必须结合重复、环境稳定性、产量水平与选择目标。</p>
    `;
  });
}

function initDownloads() {
  document.querySelectorAll("[data-download-template]").forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.dataset.downloadTemplate;
      const filename =
        type === "evidence"
          ? "evidence-ledger-template.csv"
          : "trial-data-template.csv";
      downloadText(filename, evidenceTemplates[type], "text/csv;charset=utf-8");
      showToast(`${filename} 已下载`);
    });
  });
}

function initChecklist() {
  const checkboxes = [
    ...document.querySelectorAll("#checklist-items input[type='checkbox']")
  ];
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem("pse-checklist") || "{}");
  } catch {
    saved = {};
  }

  checkboxes.forEach((box) => {
    box.checked = Boolean(saved[box.dataset.check]);
    box.addEventListener("change", update);
  });

  function update() {
    const completed = checkboxes.filter((box) => box.checked).length;
    document.getElementById(
      "checklist-progress-label"
    ).textContent = `${completed} / ${checkboxes.length}`;
    document.getElementById(
      "checklist-progress"
    ).style.width = `${(completed / checkboxes.length) * 100}%`;
    const payload = {};
    checkboxes.forEach((box) => {
      payload[box.dataset.check] = box.checked;
    });
    try {
      localStorage.setItem("pse-checklist", JSON.stringify(payload));
    } catch {
      // Checklist still works for the current session.
    }
  }
  update();
}

function initFooter() {
  document.getElementById("footer-year").textContent =
    String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initCopyButtons();
  initNavigation();
  initWorkflow();
  initPromptLab();
  initEvidence();
  initMetrics();
  initDownloads();
  initChecklist();
  initFooter();
});
