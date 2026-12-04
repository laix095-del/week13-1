const fiveVData = {
  volume: {
    title: "Volume（巨量性）：從 TB 邁向 ZB 的資料規模",
    description:
      "現代企業每日產生的交易紀錄、點擊流、物流追蹤與物聯網感測數據已突破傳統單機資料庫承載極限，需採用分散式儲存與運算叢集來達成水平擴展。",
    tools: ["HDFS / Ceph", "Amazon S3", "Apache Iceberg", "Snowflake"],
    metric1Label: "單日企業日誌增量",
    metric1Value: "10 TB – 500 TB / 日",
    metric2Label: "核心儲存策略",
    metric2Value: "列式壓縮（Parquet）＋冷熱分層"
  },
  velocity: {
    title: "Velocity（高速性）：毫秒級串流與即時回應",
    description:
      "在金融反詐欺、智慧交通與動態定價場景中，資料價值隨時間迅速衰減。系統需兼顧批次處理（Batch）與低延遲串流（Streaming）分析。",
    tools: ["Apache Kafka", "Apache Flink", "Spark Streaming", "Redis"],
    metric1Label: "串流事件延遲目標",
    metric1Value: "< 200 毫秒",
    metric2Label: "典型處理模式",
    metric2Value: "Lambda / Kappa 即時管線"
  },
  variety: {
    title: "Variety（多樣性）：跨模態結構化與非結構化整合",
    description:
      "除傳統 Excel 與關聯式表格外，超過八成資料來自文件報告、PDF、客服文字、影像與 JSON API，必須透過統一 Schema 與 Lakehouse 架構融合。",
    tools: ["MongoDB", "Elasticsearch", "Delta Lake", "向量資料庫"],
    metric1Label: "非結構化資料比例",
    metric1Value: "約 80.4%",
    metric2Label: "整合關鍵技術",
    metric2Value: "Schema-on-Read 與文字剖析"
  },
  veracity: {
    title: "Veracity（真實性）：資料品質與可信度治理",
    description:
      "高雜訊、缺漏值、重複登錄與格式不一致會嚴重扭曲分析結論。資料前處理、欄位驗證與血緣追蹤是確保「真實性」的第一道防線。",
    tools: ["Great Expectations", "dbt Tests", "Power Query", "Python Pandas"],
    metric1Label: "常見髒資料來源",
    metric1Value: "重複值、日期錯置、編碼衝突",
    metric2Label: "品質檢核原則",
    metric2Value: "完整性、一致性、即時性"
  },
  value: {
    title: "Value（價值性）：將原始數據轉化為可執行洞察",
    description:
      "大數據本身不直接產生利潤，唯有對齊商業目標、建立可解釋指標（KPI）並落地到營運流程自動化，才能實現可衡量的投資報酬率。",
    tools: ["Power BI", "Tableau", "互動式 Web 報告", "Scikit-learn"],
    metric1Label: "分析成熟度終極階段",
    metric1Value: "描述 → 診斷 → 預測 → 指示性決策",
    metric2Label: "價值衡量標準",
    metric2Value: "成本節省、準確率提升、決策週期縮短"
  }
};

const preprocessingStages = [
  { label: "0. 原始未清洗資料（基準線）", score: 64.2 },
  { label: "1. 移除重複與異常紀錄", score: 72.5 },
  { label: "2. 日期與欄位格式標準化", score: 79.8 },
  { label: "3. 缺失值統計補全與文字分欄", score: 86.4 },
  { label: "4. 特徵衍生與離群值校正完成", score: 92.8 }
];

const industryCases = [
  {
    industry: "智慧航運",
    scenario: "貨櫃船期延誤預測與行政單據自動化清洗",
    source: "AIS 船舶定位、港口報關單、Excel 航運紀錄",
    tech: "時間序列預測 + 資料標準化管線",
    impact: "資料清理工時減少 72%，準點率預警提升 24%"
  },
  {
    industry: "金融科技",
    scenario: "信用卡即時盜刷偵測與風險評分",
    source: "即時刷卡串流、裝置指紋、歷史交易庫",
    tech: "Kafka 即時串流 + 異常偵測模型",
    impact: "詐欺攔截率達 96.4%，誤報率下降 31%"
  },
  {
    industry: "智慧製造",
    scenario: "產線設備預測性維護（Predictive Maintenance）",
    source: "振動、溫度感測器 IoT 高頻訊號",
    tech: "Flink 邊緣運算 + 頻譜異常分類",
    impact: "非計畫性停機時間降低 38%，維修成本降 22%"
  },
  {
    industry: "醫療健康",
    scenario: "急診壅塞預測與病歷關鍵詞檢索",
    source: "電子病歷（EMR）、檢驗數值、生理監測",
    tech: "自然語言處理（NLP）+ 排班最佳化",
    impact: "病患候診時間縮短 19%，床位週轉率提升 15%"
  },
  {
    industry: "零售電商",
    scenario: "全通路顧客分群與動態庫存補貨",
    source: "點擊流日誌、POS 結帳、會員消費紀錄",
    tech: "RFM 客戶分群 + 需求預測模型",
    impact: "庫存週轉加速 27%，個人化轉換率提升 18%"
  },
  {
    industry: "智慧航運",
    scenario: "港口堆場調度與卡車預約排程最佳化",
    source: "閘口車牌辨識、貨櫃作業日誌",
    tech: "大數據空間熱區分析 + 排程演算法",
    impact: "拖車滯留等待時間縮短 34%"
  }
];

const growthYears = ["2020", "2021", "2022", "2023", "2024", "2025", "2026(E)"];
const structuredData = [14, 17, 21, 26, 31, 37, 43];
const unstructuredData = [50, 62, 76, 94, 118, 146, 178];

function renderFiveV(key) {
  const item = fiveVData[key];
  const container = document.getElementById("vDetailCard");
  if (!item || !container) return;

  container.innerHTML = `
    <div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="v-tags">
        ${item.tools.map((t) => `<span class="v-tag">${t}</span>`).join("")}
      </div>
    </div>
    <div class="v-metrics">
      <div>
        <div style="font-size:0.78rem;color:var(--text-muted)">${item.metric1Label}</div>
        <strong style="color:var(--primary)">${item.metric1Value}</strong>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:0.55rem">
        <div style="font-size:0.78rem;color:var(--text-muted)">${item.metric2Label}</div>
        <strong>${item.metric2Value}</strong>
      </div>
    </div>
  `;
}

function renderPreprocessingBars() {
  const container = document.getElementById("preprocessingBars");
  if (!container) return;

  container.innerHTML = preprocessingStages
    .map(
      (stage) => `
      <div>
        <div class="bar-item-head">
          <span>${stage.label}</span>
          <strong>${stage.score.toFixed(1)}%</strong>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${stage.score}%"></div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderCaseTable() {
  const tbody = document.getElementById("caseTableBody");
  const activePill = document.querySelector("#industryFilters .pill.active");
  const selectedIndustry = activePill ? activePill.dataset.industry : "all";
  const keyword = (document.getElementById("caseSearch")?.value || "").trim().toLowerCase();

  const filtered = industryCases.filter((row) => {
    const matchIndustry = selectedIndustry === "all" || row.industry === selectedIndustry;
    const text = `${row.industry} ${row.scenario} ${row.source} ${row.tech} ${row.impact}`.toLowerCase();
    const matchKeyword = !keyword || text.includes(keyword);
    return matchIndustry && matchKeyword;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center;color:var(--text-muted);padding:1.5rem;">
          找不到符合條件的案例，請嘗試調整篩選條件或搜尋關鍵字。
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (row) => `
      <tr>
        <td><span class="industry-badge">${row.industry}</span></td>
        <td><strong>${row.scenario}</strong></td>
        <td>${row.source}</td>
        <td>${row.tech}</td>
        <td style="color:var(--success);font-weight:600">${row.impact}</td>
      </tr>
    `
    )
    .join("");
}

function drawGrowthChart() {
  const canvas = document.getElementById("growthChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const showStructured = document.getElementById("toggleStructured").checked;
  const showUnstructured = document.getElementById("toggleUnstructured").checked;

  const isDark = document.body.classList.contains("dark");
  const textColor = isDark ? "#cbd5e1" : "#475569";
  const gridColor = isDark ? "#24324f" : "#dbe3ef";
  const primaryColor = isDark ? "#60a5fa" : "#1d4ed8";
  const accentColor = isDark ? "#38bdf8" : "#0ea5e9";

  const w = canvas.width;
  const h = canvas.height;
  const pad = { top: 28, right: 24, bottom: 38, left: 48 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  ctx.clearRect(0, 0, w, h);

  const maxY = 200;
  ctx.font = "12px sans-serif";
  ctx.fillStyle = textColor;
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {
    const val = (maxY / 4) * i;
    const y = pad.top + plotH - (val / maxY) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
    ctx.fillText(`${val}`, 8, y + 4);
  }

  const stepX = plotW / (growthYears.length - 1);
  growthYears.forEach((yr, idx) => {
    const x = pad.left + stepX * idx;
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.fillText(yr, x, h - 12);
  });
  ctx.textAlign = "left";

  function drawSeries(values, color, label) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    values.forEach((val, idx) => {
      const x = pad.left + stepX * idx;
      const y = pad.top + plotH - (val / maxY) * plotH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    values.forEach((val, idx) => {
      const x = pad.left + stepX * idx;
      const y = pad.top + plotH - (val / maxY) * plotH;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = textColor;
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${val}`, x, y - 10);
    });
    ctx.textAlign = "left";
  }

  if (showUnstructured) drawSeries(unstructuredData, accentColor, "非結構化");
  if (showStructured) drawSeries(structuredData, primaryColor, "結構化");
}

function setupScrollTracking() {
  const progressBar = document.getElementById("readingProgress");
  const links = Array.from(document.querySelectorAll(".toc-link"));
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    let currentId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 140) {
        currentId = sec.id;
      }
    }
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderFiveV("volume");
  renderPreprocessingBars();
  renderCaseTable();
  drawGrowthChart();
  setupScrollTracking();

  document.querySelectorAll(".v-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".v-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderFiveV(btn.dataset.v);
    });
  });

  document.querySelectorAll("#industryFilters .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#industryFilters .pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderCaseTable();
    });
  });

  document.getElementById("caseSearch")?.addEventListener("input", renderCaseTable);
  document.getElementById("toggleStructured")?.addEventListener("change", drawGrowthChart);
  document.getElementById("toggleUnstructured")?.addEventListener("change", drawGrowthChart);

  const themeToggle = document.getElementById("themeToggle");
  themeToggle?.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    document.getElementById("themeIcon").textContent = isDark ? "☀️" : "🌙";
    document.getElementById("themeLabel").textContent = isDark ? "淺色模式" : "深色模式";
    drawGrowthChart();
  });

  document.getElementById("printBtn")?.addEventListener("click", () => window.print());
});
