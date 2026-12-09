/**
 * Homepage App Directory Renderer & Category Filtering (index.html)
 * Renders compact overview cards linking to dedicated app.html?id=<id> detail pages.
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

  const gridContainer = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const appCountEl = document.getElementById("totalAppCount");

  if (appCountEl && typeof projectsData !== "undefined") {
    appCountEl.textContent = String(projectsData.length);
  }

  // Update filter button counts cleanly
  if (typeof projectsData !== "undefined") {
    filterButtons.forEach((btn) => {
      const cat = btn.getAttribute("data-filter");
      const baseLabel = btn.getAttribute("data-label") || btn.textContent.trim();
      btn.setAttribute("data-label", baseLabel);
      const count = cat === "all"
        ? projectsData.length
        : projectsData.filter((p) => p.category === cat).length;
      btn.textContent = `${baseLabel} (${count})`;
    });
  }

  function renderProjects(filter = "all") {
    if (!gridContainer || typeof projectsData === "undefined") return;
    gridContainer.innerHTML = "";

    const filtered = filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

    filtered.forEach((project, index) => {
      const detailUrl = `app.html?id=${encodeURIComponent(project.id)}`;
      const isBeta = project.statusType === "beta";
      const isRelease = project.statusType === "release";

      const card = document.createElement("article");
      card.className = `rounded-2xl p-5 transition-all duration-200 flex flex-col justify-between group bg-white dark:bg-slate-900/90 border ${
        isRelease
          ? "border-emerald-300/80 dark:border-emerald-500/40 hover:border-emerald-500 shadow-sm hover:shadow-md"
          : isBeta
            ? "border-amber-300/80 dark:border-amber-500/40 hover:border-amber-500 shadow-sm hover:shadow-md"
            : "border-slate-200/90 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 shadow-sm hover:shadow-md"
      }`;
      card.style.animationDelay = `${index * 45}ms`;

      const thumbHtml = project.previewImage
        ? `
          <a href="${detailUrl}" class="block w-full h-40 mb-4 rounded-xl overflow-hidden relative bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <img src="${project.previewImage}" alt="${project.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
            <span class="absolute bottom-2 right-2 text-[11px] font-semibold text-white bg-slate-900/80 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/15">
              詳細を見る →
            </span>
          </a>
        `
        : "";

      const statusDot = isBeta ? "bg-amber-500 animate-ping" : isRelease ? "bg-emerald-500" : "bg-slate-400";
      const statusTxt = isBeta
        ? "text-amber-700 dark:text-amber-400 font-bold"
        : isRelease
          ? "text-emerald-700 dark:text-emerald-400 font-bold"
          : "text-slate-500 dark:text-slate-400 font-medium";

      const tagsHtml = (project.tags || [])
        .slice(0, 3)
        .map((tag) => `<span class="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium">${tag}</span>`)
        .join("");

      let quickActionBadge = "";
      if (project.installerUrl && project.betaInfo) {
        quickActionBadge = `<span class="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">Win / Android β</span>`;
      } else if (project.installerUrl) {
        quickActionBadge = `<span class="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold">Windows DL</span>`;
      } else if (project.betaInfo) {
        quickActionBadge = `<span class="text-[11px] px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 font-semibold">Android β</span>`;
      } else {
        quickActionBadge = `<span class="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold">開発中</span>`;
      }

      card.innerHTML = `
        <div>
          ${thumbHtml}
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border ${project.badgeColor} truncate">
              ${project.categoryLabel}
            </span>
            <span class="text-[11px] ${statusTxt} flex items-center gap-1.5 flex-shrink-0">
              <span class="w-1.5 h-1.5 rounded-full ${statusDot}"></span>
              ${project.status}
            </span>
          </div>

          <h3 class="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
            <a href="${detailUrl}" class="flex items-center gap-2">
              ${project.icon ? `<img src="${project.icon}" alt="" class="w-7 h-7 rounded-lg object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0" />` : ""}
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
            ${quickActionBadge}
            <a href="${detailUrl}" class="text-xs sm:text-sm font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 flex items-center gap-1 group/link">
              <span>詳しく見る・DL</span>
              <i data-lucide="arrow-right" class="w-4 h-4 transform group-hover/link:translate-x-0.5 transition-transform"></i>
            </a>
          </div>
        </div>
      `;

      gridContainer.appendChild(card);
    });

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("bg-white", "dark:bg-slate-900", "text-sky-700", "dark:text-sky-400", "border-slate-200", "dark:border-slate-700", "shadow-sm");
        b.classList.add("text-slate-600", "dark:text-slate-400", "border-transparent");
      });
      btn.classList.add("bg-white", "dark:bg-slate-900", "text-sky-700", "dark:text-sky-400", "border-slate-200", "dark:border-slate-700", "shadow-sm");
      btn.classList.remove("text-slate-600", "dark:text-slate-400", "border-transparent");

      renderProjects(btn.getAttribute("data-filter") || "all");
    });
  });

  renderProjects("all");
});
