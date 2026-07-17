import { cueResponses, performers, sessionTranscript } from "./data.js";
import {
  renderCollection,
  renderFlows,
  renderLanding,
  renderLiveSession,
  renderNotFound,
  renderPerformerDetail,
  renderPerformers,
  renderSessionSetup,
  renderReview,
  renderStudio,
} from "./views.js";

const app = document.querySelector("#app");
const toastRegion = document.querySelector("#toast-region");

const state = {
  selectedGame: "open-scene",
  selectedPerformer: "mara",
  characterSeed: "An anxious lighthouse keeper who insists the fog is listening.",
  micReady: false,
  cueIntent: "natural",
  cueCursor: 0,
  liveMessages: [],
  isThinking: false,
  isHeld: false,
  redirectOpen: false,
  endSceneOpen: false,
  elapsedSeconds: 0,
  elapsed: "00:00",
  sceneTitle: "The chairs on the roof",
};

let timerId = null;
let toastTimer = null;

function routeParts() {
  if (!window.location.hash.startsWith("#/")) return [];
  return window.location.hash.slice(2).split("/").filter(Boolean);
}

function currentRoute() {
  return routeParts().join("/") || "landing";
}

function render({ preserveScroll = false } = {}) {
  const parts = routeParts();
  const route = parts[0] || "landing";
  const subroute = parts[1];
  const detail = parts[2];

  document.body.classList.toggle("is-landing", route === "landing");
  document.body.classList.toggle("is-live", route === "session" && subroute === "live");
  document.body.classList.remove("menu-open");

  if (route === "landing") {
    app.innerHTML = renderLanding();
  } else if (route === "studio") {
    app.innerHTML = renderStudio();
  } else if (route === "performers" && subroute) {
    app.innerHTML = renderPerformerDetail(subroute);
  } else if (route === "performers") {
    app.innerHTML = renderPerformers();
  } else if (route === "session" && subroute === "setup") {
    app.innerHTML = renderSessionSetup(state);
  } else if (route === "session" && subroute === "live") {
    if (!state.liveMessages.length) {
      state.liveMessages = sessionTranscript.slice(0, 3).map((line) => ({ ...line }));
    }
    app.innerHTML = renderLiveSession(state);
  } else if (route === "session" && subroute === "review") {
    app.innerHTML = renderReview(state);
  } else if (route === "flows") {
    app.innerHTML = renderFlows();
  } else if (["characters", "games", "sessions", "shows", "settings"].includes(route)) {
    app.innerHTML = renderCollection(route);
  } else {
    app.innerHTML = renderNotFound();
  }

  syncTimer(route === "session" && subroute === "live");

  if (!preserveScroll) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (detail) {
    requestAnimationFrame(() => document.querySelector(`[data-${detail}]`)?.focus());
  }
}

function syncTimer(isLive) {
  if (!isLive) {
    window.clearInterval(timerId);
    timerId = null;
    return;
  }

  if (timerId) return;
  timerId = window.setInterval(() => {
    state.elapsedSeconds += 1;
    state.elapsed = formatTime(state.elapsedSeconds);
    const timer = document.querySelector("[data-live-timer]");
    if (timer) timer.textContent = state.elapsed;
  }, 1000);
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function showToast(message) {
  if (!message) return;
  window.clearTimeout(toastTimer);
  toastRegion.innerHTML = `<div class="toast"><span aria-hidden="true">✓</span><p>${message}</p></div>`;
  requestAnimationFrame(() => toastRegion.firstElementChild?.classList.add("is-visible"));
  toastTimer = window.setTimeout(() => {
    toastRegion.firstElementChild?.classList.remove("is-visible");
    window.setTimeout(() => {
      toastRegion.innerHTML = "";
    }, 220);
  }, 2800);
}

function updateSetupChoice(input) {
  if (input.name === "game") state.selectedGame = input.value;
  if (input.name === "performer") state.selectedPerformer = input.value;
  render({ preserveScroll: true });
}

function runInterfaceCheck(button) {
  button.disabled = true;
  button.textContent = "Checking interface…";
  window.setTimeout(() => {
    state.micReady = true;
    render({ preserveScroll: true });
    showToast("Interface check complete. No audio was accessed.");
  }, 650);
}

function cuePerformer() {
  if (state.isThinking || state.isHeld) return;
  state.isThinking = true;
  render({ preserveScroll: true });
  scrollTranscript();

  window.setTimeout(() => {
    const performer = performers.find((item) => item.id === state.selectedPerformer) || performers[0];
    const options = cueResponses[state.cueIntent] || cueResponses.natural;
    const response = options[state.cueCursor % options.length];
    const tags = {
      natural: "Accepted + added",
      offer: "New playable offer",
      heighten: "Heightened",
      callback: "Callback",
    };
    state.liveMessages.push({
      id: Date.now(),
      speaker: `${performer.name} as Ellis`,
      time: state.elapsed,
      text: response,
      type: "ai",
      tag: tags[state.cueIntent],
    });
    state.cueCursor += 1;
    state.isThinking = false;
    render({ preserveScroll: true });
    scrollTranscript();
  }, 900);
}

function scrollTranscript() {
  requestAnimationFrame(() => {
    const transcript = document.querySelector("[data-live-transcript]");
    transcript?.scrollTo({ top: transcript.scrollHeight, behavior: "smooth" });
  });
}

function switchTab(button) {
  const tabName = button.dataset.tab;
  document.querySelectorAll("[data-tab]").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
    const active = panel.dataset.tabPanel === tabName;
    panel.classList.toggle("is-active", active);
    panel.hidden = !active;
  });
}

function closeDialog() {
  state.redirectOpen = false;
  state.endSceneOpen = false;
  render({ preserveScroll: true });
}

function updateVersionButton() {
  const accepted = document.querySelectorAll(".suggestion.is-accepted").length;
  const button = document.querySelector('[data-action="create-version"]');
  if (!button) return;
  button.disabled = accepted === 0;
  button.innerHTML =
    accepted === 0
      ? 'Save approved notes as v5 <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
      : `Save ${accepted} approved note${accepted === 1 ? "" : "s"} as v5 <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
}

function handleAction(actionElement, event) {
  const action = actionElement.dataset.action;

  if (action === "open-menu") {
    document.body.classList.add("menu-open");
  } else if (action === "close-menu") {
    document.body.classList.remove("menu-open");
  } else if (action === "show-toast") {
    showToast(actionElement.dataset.message);
  } else if (action === "save-performer") {
    actionElement.classList.add("is-saved");
    showToast("Performer version saved.");
  } else if (action === "use-character-example") {
    state.characterSeed = state.characterSeed.startsWith("A homesick")
      ? "An anxious lighthouse keeper who insists the fog is listening."
      : "A homesick astronaut hosting the final call-in show from orbit.";
    render({ preserveScroll: true });
    requestAnimationFrame(() => document.querySelector("#character-seed")?.focus());
  } else if (action === "check-mic") {
    runInterfaceCheck(actionElement);
  } else if (action === "cue-performer") {
    cuePerformer();
  } else if (action === "toggle-hold") {
    state.isHeld = !state.isHeld;
    render({ preserveScroll: true });
    showToast(state.isHeld ? "Performer held. It will continue listening." : "Hold released.");
  } else if (action === "open-redirect") {
    state.redirectOpen = true;
    render({ preserveScroll: true });
    requestAnimationFrame(() => document.querySelector("#redirect-note")?.focus());
  } else if (action === "apply-redirect") {
    const note = document.querySelector("#redirect-note")?.value.trim();
    state.redirectOpen = false;
    render({ preserveScroll: true });
    showToast(note ? "Private direction will shape the next cue." : "Redirect ready for the next cue.");
  } else if (action === "end-scene") {
    state.endSceneOpen = true;
    render({ preserveScroll: true });
  } else if (action === "close-dialog") {
    if (actionElement.classList.contains("modal-backdrop") && event.target !== actionElement) return;
    closeDialog();
  } else if (action === "toggle-moment") {
    actionElement.classList.toggle("is-marked");
    showToast(actionElement.classList.contains("is-marked") ? "Moment added to the director notes." : "Moment removed.");
  } else if (action === "accept-suggestion" || action === "reject-suggestion") {
    const suggestion = actionElement.closest(".suggestion");
    const accepted = action === "accept-suggestion";
    suggestion.classList.toggle("is-accepted", accepted);
    suggestion.classList.toggle("is-rejected", !accepted);
    suggestion.querySelectorAll("button").forEach((button) => button.classList.remove("is-selected"));
    actionElement.classList.add("is-selected");
    updateVersionButton();
  } else if (action === "create-version") {
    actionElement.disabled = true;
    actionElement.textContent = "Version 5 saved";
    showToast("Mara v5 created. The previous version remains available.");
  } else if (action === "save-note") {
    actionElement.textContent = "Note saved";
    showToast("Director note saved to this session.");
  }
}

document.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  const cueIntent = event.target.closest("[data-cue-intent]");
  const tab = event.target.closest("[data-tab]");

  if (actionElement) handleAction(actionElement, event);

  if (cueIntent) {
    state.cueIntent = cueIntent.dataset.cueIntent;
    render({ preserveScroll: true });
  }

  if (tab) switchTab(tab);
});

document.addEventListener("change", (event) => {
  const input = event.target;
  if (input.matches('[data-setup-form] input[type="radio"]')) {
    updateSetupChoice(input);
  }
});

document.addEventListener("input", (event) => {
  const input = event.target;
  if (input.id === "character-seed") {
    state.characterSeed = input.value.slice(0, 180);
    const count = document.querySelector("[data-seed-count]");
    if (count) count.textContent = state.characterSeed.length;
  }

  if (input.matches("[data-trait-control]")) {
    const output = document.querySelector(`output[for="${input.id}"]`);
    if (output) output.textContent = input.value;
  }
});

document.addEventListener("submit", (event) => {
  if (!event.target.matches("[data-setup-form]")) return;
  event.preventDefault();
  if (!state.micReady) {
    showToast("Run the interface check before entering the room.");
    return;
  }
  const formData = new FormData(event.target);
  state.selectedGame = formData.get("game") || state.selectedGame;
  state.selectedPerformer = formData.get("performer") || state.selectedPerformer;
  state.characterSeed = String(formData.get("characterSeed") || state.characterSeed);
  state.liveMessages = sessionTranscript.slice(0, 3).map((line) => ({ ...line }));
  state.elapsedSeconds = 0;
  state.elapsed = "00:00";
  window.location.hash = "#/session/live";
});

document.addEventListener("keydown", (event) => {
  const isFormControl = event.target.matches("input, textarea, select, button");
  if (event.key === "Escape" && (state.redirectOpen || state.endSceneOpen)) {
    closeDialog();
    return;
  }

  if (currentRoute() !== "session/live" || isFormControl) return;

  if (event.code === "Space") {
    event.preventDefault();
    cuePerformer();
  } else if (event.key.toLowerCase() === "h") {
    state.isHeld = !state.isHeld;
    render({ preserveScroll: true });
  } else if (event.key.toLowerCase() === "r") {
    state.redirectOpen = true;
    render({ preserveScroll: true });
    requestAnimationFrame(() => document.querySelector("#redirect-note")?.focus());
  }
});

window.addEventListener("hashchange", () => {
  if (window.location.hash.startsWith("#/")) render();
});

render();
