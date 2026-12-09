/**
 * Dedicated App Detail Page Renderer (app.html?id=<project_id>)
 */

function openLightbox(src, caption) {
  const lb = document.getElementById("imageLightbox");
  const img = document.getElementById("lightboxImg");
  const cap = document.getElementById("lightboxCaption");
  if (!lb || !img) return;
  img.src = src;
  img.alt = caption || "";
  if (cap) cap.textContent = caption || "";
  lb.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = document.getElementById("imageLightbox");
  if (!lb) return;
  lb.classList.add("hidden");
  document.body.style.overflow = "";
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

function buildPlatformActionPanels(project) {
  const panels = [];
  const isExternal = (url) => typeof url === "string" && /^https?:\/\//i.test(url);

  if (project.betaInfo) {
    const beta = project.betaInfo;
    const androidBtns = [];
    if (beta.groupUrl) {
      androidBtns.push(`
        <a href="${beta.groupUrl}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-slate-300 dark:border-slate-700 flex items-center gap-1.5 transition shadow-sm">
          <span>① グループ参加</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>
      `);
    }
    if (beta.testingUrl) {
      androidBtns.push(`
        <a href="${beta.testingUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition">
          <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>
          <span>② Webでテスター承認</span>
        </a>
      `);
    }
    if (beta.playStoreUrl) {
      androidBtns.push(`
        <a href="${beta.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition">
          <i data-lucide="play" class="w-3.5 h-3.5"></i>
          <span>③ Playストア</span>
        </a>
      `);
    }
    if (project.androidApkUrl) {
      androidBtns.push(`
        <a href="${project.androidApkUrl}" download class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-[11px] font-medium border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition">
          <i data-lucide="smartphone" class="w-3.5 h-3.5"></i>
          <span>APK直接DL</span>
        </a>
      `);
    }

    panels.push(`
      <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-50/90 via-white to-emerald-50/70 dark:from-amber-950/35 dark:via-slate-900/90 dark:to-emerald-950/25 border border-amber-300/80 dark:border-amber-700/50">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div class="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-amber-800 dark:text-amber-300">
            <span class="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
            <span>📱 Android版 Google Play クローズドβテスト</span>
          </div>
          ${beta.packageId ? `<span class="text-[11px] font-mono text-slate-500 dark:text-slate-400">${beta.packageId}</span>` : ""}
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${androidBtns.join("")}
        </div>
      </div>
    `);
  }

  if (project.installerUrl) {
    const winBtns = [];
    const extZip = isExternal(project.installerUrl) ? 'target="_blank" rel="noopener noreferrer"' : "download";
    winBtns.push(`
      <a href="${project.installerUrl}" ${extZip} class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-extrabold text-xs flex items-center gap-2 shadow-md shadow-sky-600/20 transition transform hover:scale-[1.02]">
        <i data-lucide="download" class="w-4 h-4"></i>
        <span>推奨インストーラー (.zip)</span>
      </a>
    `);
    if (project.rawExeUrl) {
      const extExe = isExternal(project.rawExeUrl) ? 'target="_blank" rel="noopener noreferrer"' : "download";
      winBtns.push(`
        <a href="${project.rawExeUrl}" ${extExe} class="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold border border-slate-300 dark:border-slate-700 flex items-center gap-1.5 transition shadow-sm">
          <span>単体 (.exe)</span>
        </a>
      `);
    }
    if (project.portableUrl) {
      const extPort = isExternal(project.portableUrl) ? 'target="_blank" rel="noopener noreferrer"' : "download";
      winBtns.push(`
        <a href="${project.portableUrl}" ${extPort} class="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-300 dark:border-slate-700 flex items-center gap-1.5 transition shadow-sm">
          <span>ポータブル (.zip)</span>
        </a>
      `);
    }

    panels.push(`
      <div class="p-4 rounded-2xl bg-gradient-to-r from-sky-50/80 via-white to-slate-50 dark:from-sky-950/30 dark:via-slate-900/90 dark:to-slate-900 border border-sky-200 dark:border-sky-800/50">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div class="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-sky-800 dark:text-sky-300">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>💻 Windows 10 / 11 デスクトップ版（無料配布）</span>
          </div>
          <span class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">無料インストーラー公開中</span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${winBtns.join("")}
        </div>
      </div>
    `);
  }

  return panels.join("");
}

function buildScreenshotsSection(project) {
  if (!project.screenshots || project.screenshots.length === 0) return "";
  const cards = project.screenshots
    .map((s) => {
      if (s.src) {
        const safeCaption = `${s.title} — ${s.caption || ""}`.replace(/'/g, "\\'");
        return `
          <div class="rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 group flex flex-col justify-between shadow-sm hover:shadow-md transition">
            <button type="button" onclick="openLightbox('${s.src}', '${safeCaption}')" class="w-full bg-slate-900/5 dark:bg-black/40 overflow-hidden flex items-center justify-center p-2 cursor-zoom-in relative">
              <img src="${s.src}" alt="${s.title}" class="max-h-80 w-auto object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.03]" />
              <span class="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-slate-900/75 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition flex items-center gap-1">
                <i data-lucide="zoom-in" class="w-3 h-3"></i> 拡大
              </span>
            </button>
            <div class="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="text-sm font-bold text-slate-900 dark:text-slate-100">${s.title}</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 flex-shrink-0">${s.tag || "画面"}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${s.caption || ""}</p>
            </div>
          </div>
        `;
      }
      if (s.mockupType === "gemini_coach") {
        return `
          <div class="rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950 border border-indigo-200 dark:border-indigo-800 flex flex-col justify-between shadow-sm">
            <div class="p-4 bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/70 dark:from-[#0b1329] dark:via-[#0f172a] dark:to-[#1e1b4b]">
              <div class="flex items-center justify-between border-b border-indigo-100 dark:border-indigo-500/20 pb-2 mb-3">
                <span class="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-semibold">Gemini AI Coach Preview</span>
                <span class="text-xs px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-300">Live Mockup</span>
              </div>
              <div class="mb-3">
                <div class="flex items-baseline gap-2">
                  <span class="text-2xl font-bold text-slate-900 dark:text-white tracking-wide">appreciate</span>
                  <span class="text-xs text-indigo-600 dark:text-indigo-300 font-mono">/əˈpriːʃieɪt/</span>
                </div>
                <div class="text-xs text-slate-600 dark:text-slate-300 mt-1">① 感謝する ② 正当に評価する ③ 味わう</div>
              </div>
              <div class="p-3 rounded-xl bg-white dark:bg-slate-900/90 border border-indigo-200 dark:border-indigo-500/30 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <div class="font-bold text-indigo-700 dark:text-indigo-400">💡 語源的コアイメージ</div>
                <p class="leading-relaxed">語源は <em>ad-</em> + <em>pretium</em>（価値）。対象の「本来の価値を正しく認める」から意味が広がります。</p>
              </div>
            </div>
            <div class="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
              <div class="flex items-center justify-between mb-1">
                <span class="text-sm font-bold text-slate-900 dark:text-slate-100">${s.title}</span>
                <span class="text-[11px] px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">${s.tag || "AI画面"}</span>
              </div>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${s.caption || ""}</p>
            </div>
          </div>
        `;
      }
      return "";
    })
    .join("");

  return `
    <section class="mb-10">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <i data-lucide="images" class="w-5 h-5 text-sky-500"></i>
          <span>スクリーンショット ＆ UIギャラリー (${project.screenshots.length}件)</span>
        </h2>
        <span class="text-xs text-slate-500 dark:text-slate-400">画像クリックで拡大表示</span>
      </div>
      <div class="grid grid-cols-1 ${project.screenshots.length > 1 ? "md:grid-cols-2" : ""} gap-5">
        ${cards}
      </div>
    </section>
  `;
}

function renderNotFound(root, projects) {
  root.innerHTML = `
    <div class="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-lg text-center space-y-5">
      <h1 class="text-2xl font-extrabold text-slate-900 dark:text-slate-100">指定されたアプリが見つかりませんでした</h1>
      <p class="text-sm text-slate-600 dark:text-slate-400">下の制作アプリ一覧からご覧ください。</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left pt-2">
        ${projects.map(p => `
          <a href="app.html?id=${encodeURIComponent(p.id)}" class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-sky-50 dark:hover:bg-sky-950/40 border border-slate-200 dark:border-slate-700 transition">
            <img src="${p.icon}" alt="" class="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
            <div class="min-w-0">
              <div class="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">${p.title}</div>
              <div class="text-xs text-slate-500 dark:text-slate-400 truncate">${p.categoryLabel}</div>
            </div>
          </a>
        `).join("")}
      </div>
      <div>
        <a href="index.html" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
          <span>トップページに戻る</span>
        </a>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.PortfolioCommon) {
    window.PortfolioCommon.initTheme();
    window.PortfolioCommon.initMobileMenu();
    window.PortfolioCommon.initDropdown();
  }

  const root = document.getElementById("appDetailRoot");
  if (!root || typeof projectsData === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const targetId = params.get("id") || "";
  const platform = params.get("platform") || "";
  const project = projectsData.find((p) => p.id === targetId);

  if (window.PortfolioCommon) {
    window.PortfolioCommon.populateAppMenus(projectsData, project ? project.id : "", platform);
  }

  if (!project) {
    renderNotFound(root, projectsData);
    if (window.lucide) lucide.createIcons();
    return;
  }

  document.title = `${project.title} | お勉強ロボ`;

  const isWindowsContext = platform === "windows" || ((project.platforms || []).includes("windows") && !project.betaInfo);
  const sectionCrumb = isWindowsContext
    ? { href: "index.html#windows", label: "Windows アプリ" }
    : project.betaInfo
      ? { href: "index.html#beta", label: "Android βテスト" }
      : { href: "index.html#in-dev", label: "開発中プロジェクト" };

  const platformPanelsHtml = buildPlatformActionPanels(project);

  const metricsHtml = (project.metrics || [])
    .map((m) => `
      <div class="p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="text-[11px] text-slate-500 dark:text-slate-400 mb-0.5 font-medium">${m.label}</div>
        <div class="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">${m.value}</div>
      </div>
    `)
    .join("");

  const tagsHtml = (project.tags || [])
    .map((tag) => `<span class="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">${tag}</span>`)
    .join("");

  const others = projectsData.filter((p) => p.id !== project.id);
  const othersHtml = others
    .map((o) => `
      <a href="app.html?id=${encodeURIComponent(o.id)}" class="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-600 shadow-sm transition group">
        <img src="${o.icon}" alt="${o.title}" class="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0" />
        <div class="min-w-0 flex-1">
          <div class="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 truncate">${o.title}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 truncate">${o.status}</div>
        </div>
        <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 group-hover:text-sky-500 flex-shrink-0"></i>
      </a>
    `)
    .join("");

  root.innerHTML = `
    <!-- Breadcrumb -->
    <nav class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6 flex-wrap">
      <a href="index.html" class="hover:text-slate-900 dark:hover:text-slate-200 transition">トップ</a>
      <span>/</span>
      <a href="${sectionCrumb.href}" class="hover:text-slate-900 dark:hover:text-slate-200 transition">${sectionCrumb.label}</a>
      <span>/</span>
      <span class="text-slate-800 dark:text-slate-200 font-semibold">${project.title}</span>
    </nav>

    <!-- App Hero Card -->
    <section class="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl mb-8">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="flex items-start gap-4 sm:gap-5">
          <img src="${project.icon}" alt="${project.title}" class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shadow-md flex-shrink-0" />
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full border ${project.badgeColor}">${project.categoryLabel}</span>
              <span class="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                ${project.status}
              </span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-2">${project.title}</h1>
            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${project.subtitle}</p>
          </div>
        </div>
      </div>

      ${platformPanelsHtml ? `
        <div class="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-3">
          ${platformPanelsHtml}
        </div>
      ` : ""}
    </section>

    <!-- Key Metrics -->
    ${metricsHtml ? `
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(4, Math.max(2, (project.metrics || []).length))} gap-3.5 mb-8">
        ${metricsHtml}
      </section>
    ` : ""}

    <!-- Screenshots Gallery -->
    ${buildScreenshotsSection(project)}

    <!-- Rich Description & Download Guide -->
    <section class="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
      <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
        <i data-lucide="file-text" class="w-5 h-5 text-amber-500"></i>
        <span>概要・詳細仕様</span>
      </h2>
      <div class="prose max-w-none text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
        ${project.description}
      </div>
    </section>

    <!-- Tech Stack -->
    <section class="p-6 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm mb-10">
      <div class="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">使用技術・特徴キーワード</div>
      <div class="flex flex-wrap gap-2">${tagsHtml}</div>
    </section>

    <!-- Other Apps -->
    <section class="pt-8 border-t border-slate-200 dark:border-slate-800">
      <div class="flex items-center justify-between gap-4 mb-5 flex-wrap">
        <h2 class="text-lg font-extrabold text-slate-900 dark:text-slate-100">他の制作アプリを見る</h2>
        <div class="flex items-center gap-4 text-xs sm:text-sm font-bold">
          <a href="index.html#beta" class="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1">
            <span>Android βテスト一覧</span>
          </a>
          <a href="index.html#windows" class="text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1">
            <span>Windows アプリ一覧</span>
          </a>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        ${othersHtml}
      </div>
    </section>
  `;

  if (window.lucide) {
    lucide.createIcons();
  }
});
