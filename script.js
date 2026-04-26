const zones = {
  education: {
    label: "Education",
    tab: "學術基礎",
    title: "政大政治系與跨領域訓練",
    roleTitle: "政治大學 政治學系 / 人文領袖學程",
    summary:
      "我以政治學為主軸，持續關注公共議題、社會觀察與跨領域敘事。政治系訓練我拆解制度與政策，人文領袖學程則讓我用哲學、經濟、社會學與影像文化補充分析視角。",
    bullets: [
      "National Chengchi University 政治學系，2022 - 2027，核心訓練包含比較政治、國際組織、大數據分析與選舉文宣企劃。",
      "在人文領袖榮譽學程中接觸政治哲學、經濟學、社會學理論與影像文化，建立跨領域的觀察能力。",
      "能力底色是政策與議題分析、研究方法應用、學術與觀點寫作，以及把複雜公共議題轉成可溝通內容的能力。"
    ],
    metrics: [
      ["2022-2027", "NCCU Political Science"],
      ["PPESA", "跨領域榮譽學程"]
    ],
    outfit: "學術與跨領域訓練",
    swatch: "#fff1b8",
    avatarPos: ["72%", "34%"],
    titlePos: ["72%", "34%"]
  },
  marketing: {
    label: "Marketing",
    tab: "數據行銷",
    title: "Appier 數位行銷與 AI 商業視角",
    roleTitle: "TED Sharing Club 行銷部部長 / Appier Operation Assistant",
    summary:
      "我從內容溝通走向數據行銷：在 TED 分享社，我把抽象議題轉化成社群內容；在 Appier，我接觸 AI 行銷公司如何用資料理解受眾、優化投放並支援商業決策。",
    bullets: [
      "Appier Operation Assistant, Digital Marketing，2025.02 - 2025.08，負責數位廣告素材上稿、排程管理與 campaign performance data 觀察。",
      "從多項數位行銷專案中分析受眾行為與內容表現，提煉市場洞察，協助優化溝通與投放策略。",
      "TED 分享社行銷部部長，規劃社群內容策略，帳號整體曝光成長 156%，並用 CapCut 製作圖文與短影音內容。"
    ],
    metrics: [
      ["Appier", "AI marketing exposure"],
      ["Data", "受眾與內容表現分析"]
    ],
    outfit: "內容溝通與數據行銷",
    swatch: "#ffc8db",
    avatarPos: ["97%", "48%"],
    titlePos: ["97%", "48%"]
  },
  events: {
    label: "Events",
    tab: "活動策劃",
    title: "學生會大型活動與現場統籌",
    roleTitle: "政大學生會 活動部副部長",
    summary:
      "我曾在政大學生會活動部擔任副部長，負責大型活動的規劃與現場協調。這段經驗讓我練習在多部門、多利害關係人與高流量現場之間，同時掌握時程、資源、溝通與臨場節奏。",
    bullets: [
      "Deputy Minister of Activities，2023.08 - 2024.07，共同規劃並執行 5+ 場千人規模校園活動。",
      "負責專案時程、資源配置、現場流程控管，並擔任廠商、表演團體與校內組織的主要溝通窗口。",
      "使用 Trello 進行跨部門進度追蹤與物資管理，在嚴格 deadline 下維持活動節奏與資訊一致性。"
    ],
    metrics: [
      ["5+", "大型活動"],
      ["1,000+", "參與者規模"]
    ],
    outfit: "活動企劃與現場協調",
    swatch: "#f5b976",
    avatarPos: ["9%", "48%"],
    titlePos: ["9%", "48%"]
  },
  exchange: {
    label: "Exchange",
    tab: "德國交換",
    title: "Zeppelin University 交換與跨文化視野",
    roleTitle: "Zeppelin University Exchange Student",
    summary:
      "我在德國 Zeppelin University 交換，把台灣的政治學訓練放進歐洲脈絡中重新理解。我修習 EU Politics、Gender Studies 與 Digital Transformation，也在跨文化生活中練習適應、觀察與表達。",
    bullets: [
      "Exchange Program in Germany，2025.09 - 2026.05，獲 Baden-Wurttemberg Scholarship。",
      "修習 EU Politics and Policy、Gender Studies、Digital Transformation，建立全球治理與社會制度分析視角。",
      "透過英文學術材料、跨文化互動與歐洲生活經驗，培養環境適應力、國際脈絡理解與跨文化溝通。"
    ],
    metrics: [
      ["Germany", "Zeppelin University"],
      ["C1", "English / IELTS 7"]
    ],
    outfit: "交換經驗與跨文化視野",
    swatch: "#dbeeff",
    avatarPos: ["86%", "73%"],
    titlePos: ["86%", "73%"]
  },
  projects: {
    label: "Projects",
    tab: "研究與專案",
    title: "EU 氣候政策、永續創業與政治賽局",
    roleTitle: "EU Climate Policy / Sleepresso / Political Game Theory",
    summary:
      "我的專案經驗橫跨政策研究、永續創業與政治分析。我追蹤 EU ETS2 氣候政策與利害關係人，也把 ESG、地方產業與碳權整合進永續社會企業企劃，並用賽局概念分析台灣政治案例。",
    bullets: [
      "EU Climate Policy - ETS2 stakeholder analysis：追蹤歐盟 ETS2 碳排市場政策，評估其對產業競爭力與區域政策設計的影響。",
      "Sleepresso 永續社會企業：從零設計 ESG 商業模式，結合在地農業供應鏈、碳權機制與 SDGs 8 / 12。",
      "Game-theoretic analysis of practical politics in Taiwan：蒐集新聞、官方資訊與學術評論，辨識政治行動者、誘因與可能策略。"
    ],
    metrics: [
      ["ETS2", "政策與利害關係人分析"],
      ["ESG", "永續商業模式"]
    ],
    outfit: "政策研究、永續創業與政治分析",
    swatch: "#dff4d2",
    avatarPos: ["14%", "73%"],
    titlePos: ["14%", "73%"]
  }
};

const zoneList = document.querySelector("#zoneList");
const avatar = document.querySelector("#avatar");
const room = document.querySelector(".room");
const scene = document.querySelector("#scene");
const sceneShell = document.querySelector("#sceneShell");
const resetView = document.querySelector("#resetView");
const title = document.querySelector("#zoneTitle");
const kicker = document.querySelector("#zoneKicker");
const summary = document.querySelector("#zoneSummary");
const metrics = document.querySelector("#zoneMetrics");
const bullets = document.querySelector("#zoneBullets");
const outfitText = document.querySelector("#outfitText");
const outfitSwatch = document.querySelector("#outfitSwatch");
const avatarTitle = document.querySelector("#avatarTitle");
const spotlight = document.querySelector("#spotlight");
const companionSymbol = document.querySelector("#companionSymbol");
const frogForm = document.querySelector("#frogForm");
const frogMessage = document.querySelector("#frogMessage");
const appleDropLayer = document.querySelector("#appleDropLayer");
const responseNote = document.querySelector("#responseNote");

let activeZone = "education";
let dragStart = null;
let rotateX = -4;
let rotateY = -4;
let rotateZ = 0;

if (zoneList) {
  Object.entries(zones).forEach(([key, zone]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "zone-tab";
    button.dataset.zone = key;
    button.style.setProperty("--tab-color", zone.swatch);
    button.innerHTML = `<i aria-hidden="true"></i><span><strong>${zone.tab}</strong><span>${zone.label}</span></span>`;
    zoneList.appendChild(button);
  });
}

function setActiveZone(key) {
  const zone = zones[key];
  activeZone = key;
  document.querySelectorAll("[data-zone]").forEach((item) => {
    item.classList.toggle("active", item.dataset.zone === key);
  });
  room.dataset.active = key;

  kicker.textContent = zone.label;
  title.textContent = zone.title;
  summary.textContent = zone.summary;
  metrics.innerHTML = zone.metrics
    .map(([value, label]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`)
    .join("");
  bullets.innerHTML = zone.bullets.map((item) => `<li>${item}</li>`).join("");
  outfitText.textContent = zone.outfit;
  outfitSwatch.style.setProperty("--swatch", zone.swatch);
  avatar.dataset.outfit = key;
  avatar.style.left = zone.avatarPos[0];
  avatar.style.top = zone.avatarPos[1];
  avatarTitle.textContent = zone.roleTitle;
  avatarTitle.style.left = zone.titlePos[0];
  avatarTitle.style.top = zone.titlePos[1];
  spotlight.style.left = zone.avatarPos[0];
  spotlight.style.top = zone.avatarPos[1];
  companionSymbol.dataset.symbol = key;
  companionSymbol.style.left = zone.avatarPos[0];
  companionSymbol.style.top = zone.avatarPos[1];
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-zone]");
  if (!target) return;
  setActiveZone(target.dataset.zone);
});

sceneShell.addEventListener("pointerdown", (event) => {
  if (event.target.closest("[data-zone]")) return;
  dragStart = {
    x: event.clientX,
    y: event.clientY,
    rotateX,
    rotateY,
    rotateZ
  };
  sceneShell.classList.add("dragging");
  sceneShell.setPointerCapture(event.pointerId);
});

document.querySelectorAll(".zone").forEach((zoneButton) => {
  zoneButton.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });
  zoneButton.addEventListener("click", (event) => {
    event.stopPropagation();
    setActiveZone(zoneButton.dataset.zone);
  });
});

sceneShell.addEventListener("pointermove", (event) => {
  if (!dragStart) return;
  const dx = event.clientX - dragStart.x;
  const dy = event.clientY - dragStart.y;
  rotateY = Math.max(-12, Math.min(8, dragStart.rotateY + dx * 0.045));
  rotateX = Math.max(-10, Math.min(8, dragStart.rotateX - dy * 0.035));
  scene.style.setProperty("--room-rotate-x", `${rotateX}deg`);
  scene.style.setProperty("--room-rotate-y", `${rotateY}deg`);
  scene.style.setProperty("--room-rotate-z", `${rotateZ}deg`);
});

sceneShell.addEventListener("pointerup", (event) => {
  dragStart = null;
  sceneShell.classList.remove("dragging");
  sceneShell.releasePointerCapture(event.pointerId);
});

resetView.addEventListener("click", () => {
  rotateX = -4;
  rotateY = -4;
  rotateZ = 0;
  scene.style.setProperty("--room-rotate-x", `${rotateX}deg`);
  scene.style.setProperty("--room-rotate-y", `${rotateY}deg`);
  scene.style.setProperty("--room-rotate-z", `${rotateZ}deg`);
});

if (frogForm) {
  const responseStorageKey = "annePortfolioFrogMessages";
  const forestBg = document.querySelector(".forest-bg");
  const savedResponses = JSON.parse(localStorage.getItem(responseStorageKey) || "[]");
  let responseCount = savedResponses.length;

  function saveResponses(responses) {
    localStorage.setItem(responseStorageKey, JSON.stringify(responses));
  }

  function placeResponseApple(message, index) {
    const fallX = 68 + (responseCount % 5) * 34;
    const treeX = 120 + (responseCount % 8) * 58;
    const treeY = 42 + (responseCount % 3) * 22;

    const fallenApple = document.createElement("button");
    fallenApple.type = "button";
    fallenApple.className = "fallen-apple";
    fallenApple.style.left = `${fallX}px`;
    fallenApple.style.bottom = `${34 + (responseCount % 2) * 16}px`;
    fallenApple.setAttribute("aria-label", "查看給 Anne 的回應");
    const responseText = document.createElement("span");
    responseText.textContent = message;
    fallenApple.appendChild(responseText);
    appleDropLayer.appendChild(fallenApple);

    const treeApple = document.createElement("span");
    treeApple.className = "tree-apple";
    treeApple.style.left = `${treeX}px`;
    treeApple.style.top = `${treeY}px`;
    forestBg.appendChild(treeApple);

    let appleClickCount = 0;
    fallenApple.addEventListener("click", () => {
      appleClickCount += 1;

      if (appleClickCount === 4) {
        fallenApple.remove();
        treeApple.remove();
        const responseIndex = savedResponses.indexOf(message);
        if (responseIndex >= 0) {
          savedResponses.splice(responseIndex, 1);
          saveResponses(savedResponses);
        }
        return;
      }

      fallenApple.classList.toggle("open", appleClickCount % 2 === 1);
    });
  }

  savedResponses.forEach((message, index) => {
    responseCount = index + 1;
    placeResponseApple(message, index);
  });

  frogForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = frogMessage.value.trim();
    if (!message) return;

    responseCount += 1;
    savedResponses.push(message);
    saveResponses(savedResponses);
    placeResponseApple(message, responseCount - 1);

    frogMessage.value = "";
  });
}

setActiveZone(activeZone);
