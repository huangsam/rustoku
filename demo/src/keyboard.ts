import { btnCandidates } from "./elements";
import { renderCurrentView } from "./render";
import { canInteractWithBoard, state, undo, redo, updateCell } from "./state";

export function initializeKeyboardShortcuts(): void {
  document.addEventListener("keydown", (event) => {
    if (!canInteractWithBoard()) return;

    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT")
    ) {
      return;
    }

    if (event.key === "c" || event.key === "C") {
      event.preventDefault();
      if (btnCandidates && !btnCandidates.disabled) {
        btnCandidates.click();
      }
      return;
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      event.key === "z" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      undo();
      return;
    }

    if (
      ((event.ctrlKey || event.metaKey) &&
        (event.key === "Z" || (event.shiftKey && event.key === "z"))) ||
      (event.ctrlKey && event.key === "y")
    ) {
      event.preventDefault();
      redo();
      return;
    }

    if (event.key === "Escape") {
      state.selectedCell = null;
      renderCurrentView();
      return;
    }

    if (state.selectedCell === null) return;

    if (/^[1-9]$/.test(event.key)) {
      updateCell(state.selectedCell, event.key);
      return;
    }

    if (
      event.key === "0" ||
      event.key === "." ||
      event.key === "Backspace" ||
      event.key === "Delete"
    ) {
      updateCell(state.selectedCell, "0");
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      state.selectedCell = (state.selectedCell - 9 + 81) % 81;
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      state.selectedCell = (state.selectedCell + 9) % 81;
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      state.selectedCell =
        state.selectedCell % 9 === 0
          ? state.selectedCell + 8
          : state.selectedCell - 1;
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      state.selectedCell =
        state.selectedCell % 9 === 8
          ? state.selectedCell - 8
          : state.selectedCell + 1;
    } else {
      return;
    }

    renderCurrentView();
  });
}
