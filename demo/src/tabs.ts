export type NewGameTab = "generate" | "import-export";

export function initializeNewGameTabs(
  tabGenerate: HTMLButtonElement | null,
  tabImportExport: HTMLButtonElement | null,
  tabContentGenerate: HTMLElement | null,
  tabContentImportExport: HTMLElement | null,
): void {
  if (!tabGenerate || !tabImportExport) return;

  const setActiveTab = (tab: NewGameTab): void => {
    const isGenerateTab = tab === "generate";

    tabGenerate.classList.toggle("active", isGenerateTab);
    tabGenerate.setAttribute("aria-selected", String(isGenerateTab));
    tabGenerate.tabIndex = isGenerateTab ? 0 : -1;

    tabImportExport.classList.toggle("active", !isGenerateTab);
    tabImportExport.setAttribute("aria-selected", String(!isGenerateTab));
    tabImportExport.tabIndex = isGenerateTab ? -1 : 0;

    if (tabContentGenerate) {
      tabContentGenerate.style.display = isGenerateTab ? "block" : "none";
      tabContentGenerate.hidden = !isGenerateTab;
    }

    if (tabContentImportExport) {
      tabContentImportExport.style.display = isGenerateTab ? "none" : "block";
      tabContentImportExport.hidden = isGenerateTab;
    }
  };

  const moveTabFocus = (direction: 1 | -1): void => {
    const tabs = [tabGenerate, tabImportExport];
    const currentIndex = tabs.findIndex(
      (tab) => tab === document.activeElement,
    );
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + direction + tabs.length) % tabs.length;

    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  };

  tabGenerate.onclick = () => setActiveTab("generate");
  tabGenerate.onkeydown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveTabFocus(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveTabFocus(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      tabGenerate.focus();
      tabGenerate.click();
    }
  };

  tabImportExport.onclick = () => setActiveTab("import-export");
  tabImportExport.onkeydown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveTabFocus(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveTabFocus(-1);
    } else if (event.key === "End") {
      event.preventDefault();
      tabImportExport.focus();
      tabImportExport.click();
    }
  };

  setActiveTab("generate");
}
