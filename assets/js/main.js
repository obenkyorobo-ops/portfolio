/**
 * Homepage Platform-Separated Directory Renderer (index.html)
 * 1) Priority Section: Android Closed Beta Apps (#androidBetaGrid)
 * 2) Separate Section: Windows Desktop Apps (#windowsGrid + .win-filter-btn)
 * 3) Coming Soon: In-Development Projects (#inDevGrid)
 */

document.addEventListener("DOMContentLoaded", () => {
  if (window.PortfolioCommon) {
    window.PortfolioCommon.initTheme();
    window.PortfolioCommon.initMobileMenu();
    window.PortfolioCommon.initDropdown();
    if (typeof projectsData !== "undefined") {
      window.PortfolioCommon.populateAppMenus(projectsData);
    }
  }

  if (typeof projectsData === "undefined") return;

  const androidGrid = document.getElementById("androidBetaGrid");
  const windowsGrid = document.getElementById("windowsGrid");
  const inDevGrid = document.getElementById("inDevGrid");
  const androidCountEl = document.getElementById("androidBetaCount");
  const windowsCountEl = document.getElementById("windowsAppCount");
  const winFilterButtons = document.querySelectorAll(".win-filter-btn");

  const betaPriorityOrder = ["mugen", "install_vocab", "cloppy", "xcleanbot"];
  const androidBetaApps = projectsData
    .filter((p) => (p.platforms || []).includes("android-beta"))
    .sort((a, b) => {
      const ia = betaPriorityOrder.indexOf(a.id);
      const ib = betaPriorityOrder.indexOf(b.id);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });

  const windowsApps = projectsData.filter((p) => (p.platforms || []).includes("windows"));
  const inDevApps = projectsData.filter((p) => (p.platforms || []).includes("in-dev"));

  if (androidCountEl) androidCountEl.textContent = String(androidBetaApps.length);
  if (windowsCountEl) windowsCountEl.textContent = String(windowsApps.length);

  // Update Windows-only filter button counts
  winFilterButtons.forEach((btn) => {
    const cat = btn.getAttribute("data-win-filter");
    const baseLabel = btn.getAttribute("data-label") || btn.textContent.trim();
    btn.setAttribute("data-label", baseLabel);
    const count = cat === "all"
      ? windowsApps.length
      : windowsApps.filter((p) => p.category === cat).length;
    btn.textContent = `${baseLabel} (${count})`;
  });

  function renderAndroidBetaApps() {
    if (!androidGrid) return;
    androidGrid.innerHTML = androidBetaApps
      .map((project, index) => {
        const detailUrl = `app.html?id=${encodeURIComponent(project.id)}&platform=android`;
        const beta = project.betaInfo || {};
        const label = beta.androidLabel || "Android / クローズドβ";
        const summary = beta.androidSummary || project.summary;
        const packageId = beta.packageId || "";

        const thumbHtml = project.previewImage
          ? `
            <a href="${detailUrl}" class="block w-full h-44 mb-4 rounded-xl overflow-hidden relative bg-slate-100 dark:bg-slate-950 border border-amber-200/80 dark:border-amber-800/50">
              <img src="${project.previewImage}" alt="${project.title} (Android)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"></div>
              <span class="absolute top-2.5 left-2.5 text-[11px] font-bold text-white bg-amber-600/90 px-2.5 py-0.5 rounded-full backdrop-blur-sm shadow-sm">
                Google Play Closed β
              </span>
              <span class="absolute bottom-2.5 right-2.5 text-[11px] font-semibold text-white bg-slate-900/85 px-2.5 py-0.5 rounded-md backdrop-blur-sm border border-white/15">
                詳細・スクショ →
              </span>
            </a>
          `
          : "";

        return `
          <article class="rounded-2xl p-5 transition-all duration-200 flex flex-col justify-between group bg-white dark:bg-slate-900/90 border border-amber-300/85 dark:border-amber-500/40 hover:border-amber-500 shadow-sm hover:shadow-md" style="animation-delay: ${index * 45}ms;">
            <div>
              ${thumbHtml}
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800 truncate">
                  ${label}
                </span>
                <span class="text-[11px] text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1.5 flex-shrink-0">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                  βテスター募集中
                </span>
              </div>

              <div class="flex items-center justify-between gap-2 mb-1.5">
                <h3 class="text-lg font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors min-w-0">
                  <a href="${detailUrl}" class="flex items-center gap-2.5">
                    ${project.icon ? `<img src="${project.icon}" alt="" class="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0" />` : ""}
                    <span class="truncate">${project.title}</span>
                  </a>
                </h3>
                ${packageId ? `<span class="text-[10px] font-mono text-slate-400 dark:text-slate-500 truncate hidden sm:inline">${packageId}</span>` : ""}
              </div>

              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                ${summary}
              </p>
            </div>

            <div class="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                ${beta.testingUrl ? `
                  <a href="${beta.testingUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-extrabold shadow-sm transition">
                    ② テスト承認
                  </a>
                ` : ""}
                ${beta.playStoreUrl ? `
                  <a href="${beta.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-sm transition">
                    ③ Playストア ↗
                  </a>
                ` : ""}
              </div>
              <a href="${detailUrl}" class="text-xs font-bold text-amber-700 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-300 flex items-center gap-1 group/link ml-auto">
                <span>詳細を見る</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5 transform group-hover/link:translate-x-0.5 transition-transform"></i>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderWindowsApps(filter = "all") {
    if (!windowsGrid) return;
    const filtered = filter === "all"
      ? windowsApps
      : windowsApps.filter((p) => p.category === filter);

    windowsGrid.innerHTML = filtered
      .map((project, index) => {
        const detailUrl = `app.html?id=${encodeURIComponent(project.id)}&platform=windows`;
        const winLabel = project.windowsLabel || project.categoryLabel;
        const winStatus = project.windowsStatus || "Windows 公開中";

        const filteredTags = (project.tags || [])
          .filter((tag) => tag !== "Android" && tag !== "Google Play β配信中")
          .slice(0, 3)
          .map((tag) => `<span class="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">${tag}</span>`)
          .join("");

        const thumbHtml = project.previewImage
          ? `
            <a href="${detailUrl}" class="block w-full h-44 mb-4 rounded-xl overflow-hidden relative bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <img src="${project.previewImage}" alt="${project.title} (Windows)" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out" loading="lazy" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
              <span class="absolute top-2.5 left-2.5 text-[11px] font-bold text-white bg-sky-600/90 px-2.5 py-0.5 rounded-full backdrop-blur-sm shadow-sm">
                Windows 10 / 11
              </span>
              <span class="absolute bottom-2.5 right-2.5 text-[11px] font-semibold text-white bg-slate-900/85 px-2.5 py-0.5 rounded-md backdrop-blur-sm border border-white/15">
                詳細・DL →
              </span>
            </a>
          `
          : "";

        return `
          <article class="rounded-2xl p-5 transition-all duration-200 flex flex-col justify-between group bg-white dark:bg-slate-900/90 border border-sky-300/75 dark:border-sky-500/35 hover:border-sky-500 shadow-sm hover:shadow-md" style="animation-delay: ${index * 45}ms;">
            <div>
              ${thumbHtml}
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800 truncate">
                  ${winLabel}
                </span>
                <span class="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1.5 flex-shrink-0">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  ${winStatus}
                </span>
              </div>

              <h3 class="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                <a href="${detailUrl}" class="flex items-center gap-2.5">
                  ${project.icon ? `<img src="${project.icon}" alt="" class="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0" />` : ""}
                  <span class="truncate">${project.title}</span>
                </a>
              </h3>

              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3.5 leading-relaxed">
                ${project.summary}
              </p>
            </div>

            <div>
              <div class="flex flex-wrap gap-1.5 mb-4">
                ${filteredTags}
              </div>
              <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <span class="text-[11px] px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">
                  無料インストーラー配布
                </span>
                <a href="${detailUrl}" class="text-xs sm:text-sm font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 flex items-center gap-1 group/link">
                  <span>詳細・DLページへ</span>
                  <i data-lucide="arrow-right" class="w-4 h-4 transform group-hover/link:translate-x-0.5 transition-transform"></i>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  function renderInDevApps() {
    if (!inDevGrid) return;
    inDevGrid.innerHTML = inDevApps
      .map((project) => {
        const detailUrl = `app.html?id=${encodeURIComponent(project.id)}`;
        const tagsHtml = (project.tags || [])
          .slice(0, 3)
          .map((tag) => `<span class="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">${tag}</span>`)
          .join("");

        return `
          <article class="rounded-2xl p-5 transition-all duration-200 flex flex-col justify-between group bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-sm hover:shadow-md">
            <div>
              ${project.previewImage ? `
                <a href="${detailUrl}" class="block w-full h-40 mb-4 rounded-xl overflow-hidden relative bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <img src="${project.previewImage}" alt="${project.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out" loading="lazy" />
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
                  <span class="absolute bottom-2 right-2 text-[11px] font-semibold text-white bg-slate-900/80 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/15">
                    詳細を見る →
                  </span>
                </a>
              ` : ""}
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${project.badgeColor} truncate">
                  ${project.categoryLabel}
                </span>
                <span class="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-1.5 flex-shrink-0">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  開発中
                </span>
              </div>

              <h3 class="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                <a href="${detailUrl}" class="flex items-center gap-2.5">
                  ${project.icon ? `<img src="${project.icon}" alt="" class="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0" />` : ""}
                  <span class="truncate">${project.title}</span>
                </a>
              </h3>

              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3.5 leading-relaxed">
                ${project.summary}
              </p>
            </div>

            <div>
              <div class="flex flex-wrap gap-1.5 mb-4">
                ${tagsHtml}
              </div>
              <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <span class="text-[11px] px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold">開発中</span>
                <a href="${detailUrl}" class="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1 group/link">
                  <span>詳しく見る</span>
                  <i data-lucide="arrow-right" class="w-4 h-4 transform group-hover/link:translate-x-0.5 transition-transform"></i>
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  winFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      winFilterButtons.forEach((b) => {
        b.classList.remove("bg-white", "dark:bg-slate-900", "text-sky-700", "dark:text-sky-400", "border-slate-200", "dark:border-slate-700", "shadow-sm");
        b.classList.add("text-slate-600", "dark:text-slate-400", "border-transparent");
      });
      btn.classList.add("bg-white", "dark:bg-slate-900", "text-sky-700", "dark:text-sky-400", "border-slate-200", "dark:border-slate-700", "shadow-sm");
      btn.classList.remove("text-slate-600", "dark:text-slate-400", "border-transparent");

      renderWindowsApps(btn.getAttribute("data-win-filter") || "all");
    });
  });

  renderAndroidBetaApps();
  renderWindowsApps("all");
  renderInDevApps();

  if (window.lucide) {
    lucide.createIcons();
  }
});
