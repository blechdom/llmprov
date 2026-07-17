import {
  characters,
  flows,
  games,
  performers,
  recentSessions,
  sessionTranscript,
} from "./data.js";
import { icon } from "./icons.js";

const navItems = [
  { route: "studio", label: "Home", icon: "home" },
  { route: "performers", label: "AI Performers", icon: "person" },
  { route: "characters", label: "Characters", icon: "masks" },
  { route: "games", label: "Games", icon: "spark" },
  { route: "sessions", label: "Sessions", icon: "session" },
  { route: "shows", label: "Shows", icon: "users" },
  { route: "flows", label: "Flows", icon: "flow", badge: "Soon" },
];

function logo(link = "#/") {
  return `
    <a class="wordmark" href="${link}" aria-label="llmprov home">
      <span class="wordmark-mark" aria-hidden="true">
        <span></span><span></span><span></span>
      </span>
      <span class="wordmark-type">llm<span>/</span>prov</span>
    </a>
  `;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function performerAvatar(performer, size = "medium") {
  return `
    <div class="performer-avatar performer-avatar--${size} tone-${performer.tone}" aria-hidden="true">
      <span class="avatar-orbit"></span>
      <span class="avatar-face">${performer.monogram}</span>
    </div>
  `;
}

function studioNavigation(active) {
  const links = navItems
    .map(
      (item) => `
        <a class="side-nav-link ${active === item.route ? "is-active" : ""}" href="#/${item.route}"
          ${active === item.route ? 'aria-current="page"' : ""}>
          ${icon(item.icon)}
          <span>${item.label}</span>
          ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ""}
        </a>
      `,
    )
    .join("");

  const mobileLinks = navItems
    .slice(0, 5)
    .map(
      (item) => `
        <a class="mobile-nav-link ${active === item.route ? "is-active" : ""}" href="#/${item.route}"
          ${active === item.route ? 'aria-current="page"' : ""}>
          ${icon(item.icon)}
          <span>${item.label.replace("AI ", "")}</span>
        </a>
      `,
    )
    .join("");

  return {
    sidebar: `
      <aside class="studio-sidebar" id="studio-sidebar">
        <div class="sidebar-top">
          ${logo("#/studio")}
          <button class="icon-button sidebar-close" type="button" data-action="close-menu" aria-label="Close navigation">
            ${icon("close")}
          </button>
        </div>
        <nav class="side-nav" aria-label="Studio navigation">${links}</nav>
        <div class="sidebar-bottom">
          <div class="prototype-status">
            <span class="status-light"></span>
            <div><strong>Prototype mode</strong><span>No live model connected</span></div>
          </div>
          <a class="side-nav-link" href="#/settings">${icon("settings")}<span>Settings</span></a>
          <button class="profile-chip" type="button" data-action="show-toast" data-message="Team profiles are coming next.">
            <span class="profile-avatar">RG</span>
            <span><strong>Riverglass</strong><small>Director workspace</small></span>
            ${icon("more")}
          </button>
        </div>
      </aside>
      <div class="sidebar-scrim" data-action="close-menu"></div>
    `,
    mobile: `<nav class="mobile-nav" aria-label="Mobile studio navigation">${mobileLinks}</nav>`,
  };
}

function studioShell(content, active = "studio", options = {}) {
  const navigation = studioNavigation(active);
  return `
    <div class="studio-shell ${options.fullBleed ? "studio-shell--full" : ""}">
      ${navigation.sidebar}
      <div class="studio-content">
        <header class="studio-mobile-header">
          <button class="icon-button" type="button" data-action="open-menu" aria-label="Open navigation">
            ${icon("menu")}
          </button>
          ${logo("#/studio")}
          <a class="mobile-avatar" href="#/settings" aria-label="Open settings">RG</a>
        </header>
        ${content}
      </div>
      ${navigation.mobile}
    </div>
  `;
}

function pageHeader({ eyebrow, title, copy, action = "" }) {
  return `
    <header class="page-header">
      <div>
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
        <h1>${title}</h1>
        ${copy ? `<p class="page-intro">${copy}</p>` : ""}
      </div>
      ${action}
    </header>
  `;
}

function performerCard(performer, compact = false) {
  return `
    <article class="performer-card ${compact ? "performer-card--compact" : ""}">
      <div class="performer-card-top">
        ${performerAvatar(performer, compact ? "small" : "medium")}
        <span class="soft-badge">${performer.status}</span>
      </div>
      <div class="performer-card-copy">
        <p class="card-kicker">${performer.archetype}</p>
        <h3>${performer.name}</h3>
        <p>${performer.description}</p>
      </div>
      <div class="performer-card-footer">
        <span>${performer.sessions} session${performer.sessions === 1 ? "" : "s"}</span>
        <a class="circle-link" href="#/performers/${performer.id}" aria-label="Open ${performer.name}">
          ${icon("arrow")}
        </a>
      </div>
    </article>
  `;
}

export function renderLanding() {
  return `
    <div class="landing tool-landing">
      <header class="landing-header">
        ${logo("#/")}
        <nav class="landing-nav" aria-label="Primary">
          <a href="#/studio">Studio</a>
          <a href="#/performers">Performers</a>
          <a href="#/flows">Flows</a>
        </nav>
        <a class="button button--ink button--small" href="#/session/setup">Start session ${icon("arrow")}</a>
      </header>

      <main class="tool-home" id="main-content">
        <section class="tool-intro">
          <div class="tool-intro-copy">
            <p class="eyebrow">AI improv systems tool · browser prototype</p>
            <h1>llmprov</h1>
            <p class="tool-definition">
              Configure AI performers, characters, games, inputs, outputs, and coordination flows for improv sessions and shows.
            </p>
            <div class="tool-actions">
              <a class="button button--coral" href="#/session/setup">Start session ${icon("arrow")}</a>
              <a class="button button--ghost" href="#/studio">Open studio</a>
            </div>
            <div class="tool-notice">
              <span>${icon("light")}</span>
              <p><strong>Prototype status</strong>The interface works. Dialogue and analysis use sample data; microphone, model, and voice services are not connected.</p>
            </div>
          </div>

          <aside class="start-panel">
            <div class="start-panel-heading">
              <div><p class="eyebrow">Default setup</p><h2>Open two-person scene</h2></div>
              <span class="soft-badge">3 min</span>
            </div>
            <div class="start-panel-row">
              ${performerAvatar(performers[0], "small")}
              <div>
                <span>AI performer</span>
                <strong>Mara</strong>
                <small>Grounded partner</small>
              </div>
            </div>
            <dl class="start-panel-details">
              <div><dt>Character seed</dt><dd>An anxious lighthouse keeper who insists the fog is listening.</dd></div>
              <div><dt>Participation</dt><dd>Speaks only when cued</dd></div>
              <div><dt>Output</dt><dd>Simulated text response</dd></div>
            </dl>
            <a class="button button--ink button--full" href="#/session/setup">Review setup ${icon("arrow")}</a>
          </aside>
        </section>

        <section class="tool-section">
          <header class="tool-section-header">
            <p class="eyebrow">Current workflow</p>
            <h2>What the tool does</h2>
          </header>
          <div class="operation-list">
            <article>
              <span>01</span>
              <div><h3>Configure</h3><p>Select a game, performer, character, participation mode, and input/output settings.</p></div>
              <a href="#/session/setup" aria-label="Open session setup">${icon("arrow")}</a>
            </article>
            <article>
              <span>02</span>
              <div><h3>Run live</h3><p>Use cue, hold, redirect, and end controls. The current actor flow requires a director cue before output.</p></div>
              <a href="#/session/live" aria-label="Open live session">${icon("arrow")}</a>
            </article>
            <article>
              <span>03</span>
              <div><h3>Review</h3><p>Read the transcript, mark moments, add a director note, and approve changes to the performer profile.</p></div>
              <a href="#/session/review" aria-label="Open session review">${icon("arrow")}</a>
            </article>
          </div>
        </section>

        <section class="tool-section tool-status-grid">
          <article class="status-panel">
            <header><span class="status-indicator status-indicator--available"></span><div><p class="eyebrow">Available now</p><h2>Interface and workflow</h2></div></header>
            <ul>
              <li>${icon("check")} Performer library and behavior settings</li>
              <li>${icon("check")} Characters kept separate from performers</li>
              <li>${icon("check")} Game and session configuration</li>
              <li>${icon("check")} Director-cued live controls</li>
              <li>${icon("check")} Transcript review and versioned notes</li>
              <li>${icon("check")} Flow and stage-output concepts</li>
            </ul>
          </article>
          <article class="status-panel">
            <header><span class="status-indicator status-indicator--offline"></span><div><p class="eyebrow">Not connected</p><h2>Runtime services</h2></div></header>
            <ul>
              <li>${icon("close")} Microphone and speech-to-text</li>
              <li>${icon("close")} Language model inference</li>
              <li>${icon("close")} Text-to-speech audio</li>
              <li>${icon("close")} Persistent accounts or storage</li>
              <li>${icon("close")} Lighting, sound, OSC, MIDI, or DMX</li>
              <li>${icon("close")} Multi-actor coordination</li>
            </ul>
          </article>
        </section>

        <section class="tool-section">
          <header class="tool-section-header">
            <p class="eyebrow">Data model</p>
            <h2>Core parts</h2>
          </header>
          <div class="component-grid">
            <a href="#/performers">
              <span>${icon("person")}</span>
              <h3>Performer</h3>
              <p>Persistent improv technique, timing, initiative, and director notes.</p>
            </a>
            <a href="#/characters">
              <span>${icon("masks")}</span>
              <h3>Character</h3>
              <p>A temporary role, want, voice, relationship, and point of view.</p>
            </a>
            <a href="#/games">
              <span>${icon("session")}</span>
              <h3>Game</h3>
              <p>Rules, duration, turn structure, inputs, outputs, and boundaries.</p>
            </a>
            <a href="#/flows">
              <span>${icon("flow")}</span>
              <h3>Flow</h3>
              <p>Ordered listening, reasoning, approval, and output steps.</p>
            </a>
          </div>
        </section>

        <section class="tool-start">
          <div>
            <p class="eyebrow">Start</p>
            <h2>Run the default session or configure your own.</h2>
          </div>
          <div>
            <a class="button button--coral" href="#/session/setup">Set up session ${icon("arrow")}</a>
            <a class="text-link" href="#/studio">Go to studio</a>
          </div>
        </section>
      </main>

      <footer class="landing-footer tool-footer">
        ${logo("#/")}
        <p>Browser prototype. No model or audio services connected.</p>
        <div><a href="#/studio">Studio</a><a href="#/flows">Flows</a><a href="#/settings">Settings</a></div>
        <span>llmprov · 2026</span>
      </footer>
    </div>
  `;
}

export function renderStudio() {
  const content = `
    <main class="studio-page" id="main-content">
      <div class="dashboard-greeting">
        <div>
          <p class="eyebrow">Workspace</p>
          <h1>Studio</h1>
        </div>
        <a class="button button--ink" href="#/session/setup">${icon("plus")} New session</a>
      </div>

      <section class="quick-start-card">
        <div class="quick-start-copy">
          <span class="soft-badge soft-badge--light">Default setup</span>
          <h2>Mara · Open two-person scene</h2>
          <p>Three-minute live scene. Mara uses the grounded-partner profile and speaks only when cued.</p>
          <div class="quick-meta">
            <span>${icon("clock")} About 3 minutes</span>
            <span>${icon("person")} Grounded partner</span>
          </div>
          <a class="button button--cream" href="#/session/setup">Open setup ${icon("arrow")}</a>
        </div>
        <div class="quick-stage">
          <div class="quick-orbit"></div>
          ${performerAvatar(performers[0], "large")}
          <div class="note-float note-float--one"><span>Last note</span>Leave one more beat</div>
          <div class="note-float note-float--two"><span>Focus</span>Relationship first</div>
        </div>
      </section>

      <section class="dashboard-section">
        <div class="section-row">
          <div><p class="eyebrow">Library</p><h2>AI performers</h2></div>
          <a class="text-link" href="#/performers">View all ${icon("arrow")}</a>
        </div>
        <div class="performer-grid performer-grid--three">
          ${performers.slice(0, 3).map((performer) => performerCard(performer, true)).join("")}
        </div>
      </section>

      <section class="dashboard-section dashboard-columns">
        <div>
          <div class="section-row">
            <div><p class="eyebrow">Recent work</p><h2>Sessions</h2></div>
            <a class="text-link" href="#/sessions">See history ${icon("arrow")}</a>
          </div>
          <div class="session-list">
            ${recentSessions
              .map(
                (session, index) => `
                  <a class="session-row" href="${index === 0 ? "#/session/review" : "#/sessions"}">
                    <span class="session-play">${icon(index === 0 ? "play" : "note")}</span>
                    <span class="session-main"><strong>${session.title}</strong><small>${session.meta}</small></span>
                    <span class="session-duration">${session.duration}</span>
                    <span class="session-status">${session.status}</span>
                    ${icon("chevron")}
                  </a>
                `,
              )
              .join("")}
          </div>
        </div>
        <aside class="tip-card">
          <span class="tip-icon">${icon("light")}</span>
          <p class="eyebrow">Performer notes</p>
          <h3>Use observable behavior.</h3>
          <p>Example: “Wait one beat after an emotional offer” instead of “be thoughtful.”</p>
          <a href="#/performers/mara">Open performer workshop ${icon("arrow")}</a>
        </aside>
      </section>
    </main>
  `;

  return studioShell(content, "studio");
}

export function renderPerformers() {
  const content = `
    <main class="studio-page" id="main-content">
      ${pageHeader({
        eyebrow: "Library",
        title: "AI performers",
        copy: "Develop lasting improv technique, then cast each performer in new characters and games.",
        action: `<button class="button button--ink" type="button" data-action="show-toast" data-message="Performer creation will open as a guided workshop.">${icon("plus")} New performer</button>`,
      })}
      <div class="filter-row" aria-label="Performer filters">
        <button class="filter-pill is-active" type="button">All <span>${performers.length}</span></button>
        <button class="filter-pill" type="button">Session ready <span>2</span></button>
        <button class="filter-pill" type="button">Drafts <span>1</span></button>
        <div class="filter-spacer"></div>
        <button class="filter-pill filter-pill--icon" type="button" data-action="show-toast" data-message="Search will be useful once your company grows.">${icon("spark")} Find</button>
      </div>
      <div class="performer-grid">
        ${performers.map((performer) => performerCard(performer)).join("")}
        <button class="new-card" type="button" data-action="show-toast" data-message="Performer creation is not implemented in this prototype.">
          <span>${icon("plus")}</span>
          <strong>Create a performer</strong>
          <small>Start from a technique template</small>
        </button>
      </div>
    </main>
  `;
  return studioShell(content, "performers");
}

function traitRow(label, value, name) {
  return `
    <label class="trait-row">
      <span><strong>${label}</strong><output for="${name}">${value}</output></span>
      <input id="${name}" name="${name}" type="range" min="0" max="100" value="${value}" data-trait-control />
    </label>
  `;
}

export function renderPerformerDetail(id = "mara") {
  const performer = performers.find((item) => item.id === id) || performers[0];
  const content = `
    <main class="studio-page performer-workshop" id="main-content">
      <a class="back-link" href="#/performers">${icon("back")} All performers</a>
      <header class="performer-hero">
        <div class="performer-identity">
          ${performerAvatar(performer, "large")}
          <div>
            <div class="identity-line"><span class="soft-badge">${performer.status}</span><span>Version 4</span></div>
            <p class="card-kicker">${performer.archetype}</p>
            <h1>${performer.name}</h1>
            <p>${performer.description}</p>
          </div>
        </div>
        <div class="performer-actions">
          <button class="button button--ghost" type="button" data-action="save-performer">${icon("check")} Save version</button>
          <a class="button button--coral" href="#/session/setup">Use ${performer.name} ${icon("arrow")}</a>
        </div>
      </header>

      <div class="tabs" role="tablist" aria-label="Performer workshop sections">
        <button class="tab is-active" type="button" role="tab" aria-selected="true" data-tab="technique">Technique</button>
        <button class="tab" type="button" role="tab" aria-selected="false" data-tab="direction">Director notes</button>
        <button class="tab" type="button" role="tab" aria-selected="false" data-tab="versions">Versions</button>
        <button class="tab" type="button" role="tab" aria-selected="false" data-tab="session-history">Sessions <span>${performer.sessions}</span></button>
      </div>

      <section class="workshop-panel is-active" data-tab-panel="technique">
        <div class="workshop-main">
          <div class="panel-card">
            <div class="panel-heading">
              <div><p class="eyebrow">Behavior settings</p><h2>Technique controls</h2></div>
              <button class="icon-button" type="button" data-action="show-toast" data-message="These controls compile into observable performer guidance.">${icon("more")}</button>
            </div>
            <div class="trait-list">
              ${traitRow("Initiative", performer.traits.initiative, "initiative")}
              ${traitRow("Brevity", performer.traits.brevity, "brevity")}
              ${traitRow("Emotional expression", performer.traits.emotionality, "emotionality")}
              ${traitRow("Pattern play", performer.traits.patternPlay, "patternPlay")}
            </div>
            <div class="range-legend"><span>Follow the room</span><span>Lead the move</span></div>
          </div>

          <div class="panel-card">
            <div class="panel-heading">
              <div><p class="eyebrow">Technique stack</p><h2>Rules of play</h2></div>
              <button class="text-button" type="button" data-action="show-toast" data-message="A new technique note would be added here.">${icon("plus")} Add note</button>
            </div>
            <ol class="technique-list">
              ${performer.technique
                .map(
                  (technique, index) => `
                    <li><span>${String(index + 1).padStart(2, "0")}</span><strong>${technique}</strong><button type="button" aria-label="More options">${icon("more")}</button></li>
                  `,
                )
                .join("")}
            </ol>
          </div>
        </div>
        <aside class="workshop-aside">
          <div class="direction-card">
            <p class="eyebrow">Current director note</p>
            <blockquote>“${performer.note}”</blockquote>
            <span>Added after session 08</span>
          </div>
          <div class="behavior-preview">
            <p class="eyebrow">Response example</p>
            <div class="preview-dialogue"><span>Partner</span><p>I packed your red suitcase.</p></div>
            <div class="preview-dialogue preview-dialogue--ai"><span>${performer.name}</span><p>Then you already know I’m not coming back.</p></div>
            <button class="text-link" type="button" data-action="show-toast" data-message="A fresh preview would use your current performer settings.">${icon("play")} Generate another example</button>
          </div>
        </aside>
      </section>

      <section class="workshop-panel" data-tab-panel="direction" hidden>
        <div class="panel-card panel-card--wide">
          <p class="eyebrow">Director note</p>
          <h2>Edit performer direction</h2>
          <label class="field-label" for="director-note">Director note</label>
          <textarea id="director-note" rows="6">${performer.note}</textarea>
          <div class="note-prompts"><span>Try an observable note:</span><button type="button">Leave a longer beat</button><button type="button">Ask fewer questions</button><button type="button">Name the relationship</button></div>
        </div>
      </section>

      <section class="workshop-panel" data-tab-panel="versions" hidden>
        <div class="panel-card panel-card--wide">
          <p class="eyebrow">Development history</p><h2>Four reversible versions</h2>
          <div class="version-list">
            <article><span>v4</span><div><strong>More space after emotional offers</strong><p>Current · Today · based on “The chairs on the roof”</p></div><span class="soft-badge">Current</span></article>
            <article><span>v3</span><div><strong>Prioritize relationship before mystery</strong><p>Jun 21 · 3 sessions</p></div><button class="text-button" type="button">Compare</button></article>
            <article><span>v2</span><div><strong>Shorter responses and clearer offers</strong><p>Jun 10 · 2 sessions</p></div><button class="text-button" type="button">Compare</button></article>
          </div>
        </div>
      </section>

      <section class="workshop-panel" data-tab-panel="session-history" hidden>
        <div class="panel-card panel-card--wide">
          <p class="eyebrow">Sessions with ${performer.name}</p><h2>Recent session history</h2>
          <div class="session-list">
            ${recentSessions.map((session) => `<a class="session-row" href="#/session/review"><span class="session-play">${icon("play")}</span><span class="session-main"><strong>${session.title}</strong><small>${session.meta}</small></span><span>${session.duration}</span>${icon("chevron")}</a>`).join("")}
          </div>
        </div>
      </section>
    </main>
  `;
  return studioShell(content, "performers");
}

function setupStep(number, label, active = false) {
  return `<span class="setup-step ${active ? "is-active" : ""}"><i>${number}</i>${label}</span>`;
}

export function renderSessionSetup(state) {
  const selectedPerformer = performers.find((item) => item.id === state.selectedPerformer) || performers[0];
  const selectedGame = games.find((item) => item.id === state.selectedGame) || games[0];

  const content = `
    <main class="studio-page setup-page" id="main-content">
      <div class="setup-top">
        <a class="back-link" href="#/studio">${icon("back")} Studio</a>
        <div class="setup-progress" aria-label="Session setup progress">
          ${setupStep(1, "Scene", true)}<i></i>${setupStep(2, "Sound", state.micReady)}<i></i>${setupStep(3, "Run")}
        </div>
        <span class="prototype-pill">Interface prototype</span>
      </div>

      ${pageHeader({
        eyebrow: "New session",
        title: "Set up a session",
        copy: "Select a game, performer, and optional character. Configure live inputs and outputs before starting.",
      })}

      <form class="setup-layout" data-setup-form>
        <div class="setup-main">
          <fieldset class="setup-section">
            <legend><span>01</span><div><strong>Choose a game</strong><small>The game contract gives the scene its shape.</small></div></legend>
            <div class="game-choice-grid">
              ${games
                .map(
                  (game) => `
                    <label class="game-choice ${state.selectedGame === game.id ? "is-selected" : ""}">
                      <input type="radio" name="game" value="${game.id}" ${state.selectedGame === game.id ? "checked" : ""} />
                      <span class="choice-check">${icon("check")}</span>
                      <span class="game-icon">${icon(game.icon === "lines" ? "session" : game.icon === "seat" ? "person" : "spark")}</span>
                      <span class="card-kicker">${game.eyebrow}</span>
                      <strong>${game.name}</strong>
                      <small>${game.description}</small>
                      <span class="choice-meta"><i>${game.duration}</i><i>${game.difficulty}</i></span>
                    </label>
                  `,
                )
                .join("")}
            </div>
          </fieldset>

          <fieldset class="setup-section">
            <legend><span>02</span><div><strong>Cast an AI performer</strong><small>Technique stays consistent; the character changes.</small></div></legend>
            <div class="cast-choice-list">
              ${performers
                .map(
                  (performer) => `
                    <label class="cast-choice ${state.selectedPerformer === performer.id ? "is-selected" : ""}">
                      <input type="radio" name="performer" value="${performer.id}" ${state.selectedPerformer === performer.id ? "checked" : ""} />
                      ${performerAvatar(performer, "tiny")}
                      <span><strong>${performer.name}</strong><small>${performer.archetype}</small></span>
                      <p>${performer.description}</p>
                      <span class="choice-check">${icon("check")}</span>
                    </label>
                  `,
                )
                .join("")}
            </div>
          </fieldset>

          <fieldset class="setup-section character-section">
            <legend><span>03</span><div><strong>Add a character seed</strong><small>Optional. One vivid sentence is plenty.</small></div></legend>
            <label class="seed-field" for="character-seed">
              <span>Character seed</span>
              <textarea id="character-seed" name="characterSeed" rows="3" maxlength="180" placeholder="e.g. An anxious lighthouse keeper who insists the fog is listening.">${escapeHtml(state.characterSeed)}</textarea>
              <small><button type="button" data-action="use-character-example">${icon("spark")} Use example</button><span><output data-seed-count>${state.characterSeed.length}</output>/180</span></small>
            </label>
          </fieldset>

          <fieldset class="setup-section sound-check">
            <legend><span>04</span><div><strong>Check the room</strong><small>This prototype never requests microphone access or records audio.</small></div></legend>
            <div class="sound-check-card ${state.micReady ? "is-ready" : ""}">
              <span class="sound-icon">${icon(state.micReady ? "check" : "mic")}</span>
              <div>
                <strong>${state.micReady ? "Interface check complete" : "Preview the sound check"}</strong>
                <p>${state.micReady ? "The live controls are available." : "Run the simulated microphone and speaker check."}</p>
              </div>
              <div class="fake-meter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              <button class="button button--ghost" type="button" data-action="check-mic">${state.micReady ? "Check again" : "Run interface check"}</button>
            </div>
          </fieldset>
        </div>

        <aside class="setup-summary">
          <p class="eyebrow">Session summary</p>
          <div class="summary-cast">
            ${performerAvatar(selectedPerformer, "small")}
            <div><span>AI performer</span><strong>${selectedPerformer.name}</strong><small>${selectedPerformer.archetype}</small></div>
          </div>
          <dl>
            <div><dt>Game</dt><dd>${selectedGame.name}</dd></div>
            <div><dt>Character</dt><dd>${state.characterSeed ? escapeHtml(state.characterSeed) : "Not specified"}</dd></div>
            <div><dt>Participation</dt><dd>Director-cued</dd></div>
            <div><dt>Target time</dt><dd>${selectedGame.duration}</dd></div>
          </dl>
          <div class="consent-note">${icon("light")} <p><strong>Room agreement</strong>Tell everyone when AI listening or recording is active. This prototype does neither.</p></div>
          <button class="button button--coral button--full" type="submit" ${state.micReady ? "" : "disabled"}>
            Open live session ${icon("arrow")}
          </button>
          ${state.micReady ? "" : '<p class="summary-hint">Run the interface check to continue.</p>'}
        </aside>
      </form>
    </main>
  `;

  return studioShell(content, "sessions");
}

export function renderLiveSession(state) {
  const performer = performers.find((item) => item.id === state.selectedPerformer) || performers[0];
  const game = games.find((item) => item.id === state.selectedGame) || games[0];
  const messages = state.liveMessages.length ? state.liveMessages : sessionTranscript.slice(0, 3);

  return `
    <div class="live-page">
      <header class="live-header">
        <div class="live-brand">${logo("#/studio")}</div>
        <div class="live-scene-title">
          <span class="record-dot"></span>
          <div><strong>${game.name}</strong><small>${state.sceneTitle || "The chairs on the roof"}</small></div>
        </div>
        <div class="live-time"><span data-live-timer>${state.elapsed || "00:00"}</span><small>Target ${game.duration}</small></div>
        <button class="button button--danger button--small" type="button" data-action="end-scene">${icon("stop")} End scene</button>
      </header>

      <div class="prototype-banner">
        ${icon("light")} <strong>Interactive prototype:</strong> dialogue is prewritten; no microphone, model, or voice service is connected.
      </div>

      <main class="live-layout" id="main-content">
        <aside class="scene-context">
          <div class="live-panel-heading"><p class="eyebrow">Scene context</p><button class="icon-button" type="button">${icon("more")}</button></div>
          <div class="context-block">
            <span>Suggestion</span>
            <strong>A promise</strong>
          </div>
          <div class="context-block">
            <span>Relationship</span>
            <strong>Estranged parent & child</strong>
          </div>
          <div class="context-block">
            <span>Character</span>
            <p>${escapeHtml(state.characterSeed || characters[0].seed)}</p>
          </div>
          <div class="context-cast">
            <span>On stage</span>
            <div>${performerAvatar(performer, "tiny")}<p><strong>${performer.name}</strong><small>${performer.archetype}</small></p><i class="listening-pulse"></i></div>
            <div><span class="human-avatar">YO</span><p><strong>You</strong><small>Human performer</small></p></div>
          </div>
          <button class="text-button" type="button" data-action="show-toast" data-message="A private director note would be saved without entering the scene.">${icon("note")} Add private note</button>
        </aside>

        <section class="transcript-stage" aria-label="Live session transcript">
          <div class="stage-listening">
            <div class="waveform" aria-hidden="true">${Array.from({ length: 18 }, (_, index) => `<i style="--i:${index};--h:${20 + ((index * 17) % 64)}%"></i>`).join("")}</div>
            <span>${state.isHeld ? "Performer is holding" : "Room listening preview"}</span>
          </div>
          <div class="live-transcript" data-live-transcript>
            ${messages
              .map(
                (line) => `
                  <article class="transcript-line transcript-line--${line.type}">
                    <div><span>${line.speaker}</span><time>${line.time}</time></div>
                    <p>${line.text}</p>
                    ${line.tag ? `<span class="moment-tag">${icon("spark")} ${line.tag}</span>` : ""}
                  </article>
                `,
              )
              .join("")}
            ${state.isThinking ? `<div class="thinking-line"><span></span><span></span><span></span><small>${performer.name} is finding one move</small></div>` : ""}
          </div>
          <p class="transcript-edge">Live transcript preview</p>
        </section>

        <aside class="cue-console">
          <div class="live-panel-heading"><div><p class="eyebrow">Director console</p><h2>Next cue</h2></div></div>
          <div class="cue-intents" role="group" aria-label="Cue intention">
            ${[
              ["natural", "Respond naturally"],
              ["offer", "Make an offer"],
              ["heighten", "Heighten"],
              ["callback", "Call back"],
            ]
              .map(
                ([value, label]) => `
                  <button class="cue-intent ${state.cueIntent === value ? "is-active" : ""}" type="button" data-cue-intent="${value}">
                    <span>${label}</span>${state.cueIntent === value ? icon("check") : ""}
                  </button>
                `,
              )
              .join("")}
          </div>
          <button class="main-cue ${state.isHeld ? "is-held" : ""}" type="button" data-action="cue-performer" ${state.isThinking || state.isHeld ? "disabled" : ""}>
            <span class="main-cue-icon">${icon("mic")}</span>
            <span><strong>${state.isHeld ? "Holding" : state.isThinking ? "Finding one move…" : `Cue ${performer.name}`}</strong><small>${state.isHeld ? "Release hold before cueing" : "Speak once, then return to listening"}</small></span>
            <kbd>Space</kbd>
          </button>
          <div class="console-actions">
            <button class="${state.isHeld ? "is-active" : ""}" type="button" data-action="toggle-hold">${icon("hold")}<span>${state.isHeld ? "Release" : "Hold"}</span></button>
            <button type="button" data-action="open-redirect">${icon("redirect")}<span>Redirect</span></button>
            <button type="button" data-action="show-toast" data-message="The AI performer would exit and continue listening.">${icon("back")}<span>Exit</span></button>
          </div>
          <div class="cue-guidance">
            <p class="eyebrow">Current performer note</p>
            <blockquote>“${performer.note}”</blockquote>
          </div>
          <div class="shortcut-hint"><span><kbd>Space</kbd> Cue</span><span><kbd>H</kbd> Hold</span><span><kbd>R</kbd> Redirect</span></div>
        </aside>
      </main>

      ${state.redirectOpen ? renderRedirectDialog() : ""}
      ${state.endSceneOpen ? renderEndSceneDialog() : ""}
    </div>
  `;
}

function renderRedirectDialog() {
  return `
    <div class="modal-backdrop" data-action="close-dialog">
      <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="redirect-title" data-modal-card>
        <button class="icon-button modal-close" type="button" data-action="close-dialog" aria-label="Close">${icon("close")}</button>
        <p class="eyebrow">Private direction</p>
        <h2 id="redirect-title">Redirect the performer.</h2>
        <p>This note changes the next move without becoming part of the scene.</p>
        <label class="field-label" for="redirect-note">Direction</label>
        <textarea id="redirect-note" rows="4" placeholder="e.g. Slow down. Let the relationship matter more than the mystery."></textarea>
        <div class="modal-suggestions"><button type="button">Shorter response</button><button type="button">Raise the stakes</button><button type="button">Follow my lead</button></div>
        <button class="button button--ink button--full" type="button" data-action="apply-redirect">Apply to next cue ${icon("arrow")}</button>
      </section>
    </div>
  `;
}

function renderEndSceneDialog() {
  return `
    <div class="modal-backdrop" data-action="close-dialog">
      <section class="modal-card modal-card--center" role="dialog" aria-modal="true" aria-labelledby="end-title" data-modal-card>
        <span class="modal-hero-icon">${icon("stop")}</span>
        <p class="eyebrow">End session</p>
        <h2 id="end-title">End this session?</h2>
        <p>The transcript and current performer notes will remain available on the review page.</p>
        <div class="modal-actions">
          <button class="button button--ghost" type="button" data-action="close-dialog">Keep playing</button>
          <a class="button button--coral" href="#/session/review">Review scene ${icon("arrow")}</a>
        </div>
      </section>
    </div>
  `;
}

export function renderReview(state) {
  const performer = performers.find((item) => item.id === state.selectedPerformer) || performers[0];
  const transcript = state.liveMessages.length > 3 ? state.liveMessages : sessionTranscript;
  const suggestions = [
    {
      id: "space",
      title: "Leave one more beat after an emotional offer",
      reason: "Mara responded within 0.4 seconds after two relationship reveals.",
      type: "Timing",
    },
    {
      id: "mystery",
      title: "Ground mystery in the relationship first",
      reason: "The fog idea landed best when it changed what parent and child wanted from each other.",
      type: "Scene work",
    },
    {
      id: "questions",
      title: "Continue avoiding questions as default responses",
      reason: "All six responses made declarative, playable offers.",
      type: "Keep",
    },
  ];

  const content = `
    <main class="studio-page review-page" id="main-content">
      <div class="review-topbar">
        <a class="back-link" href="#/sessions">${icon("back")} Sessions</a>
        <span class="soft-badge">Review ready</span>
        <div><button class="button button--ghost button--small" type="button" data-action="show-toast" data-message="A shareable session link would be copied.">Share</button><a class="button button--ink button--small" href="#/session/setup">Run it again ${icon("arrow")}</a></div>
      </div>

      <header class="review-hero">
        <div>
          <p class="eyebrow">Session 09 · Today at 2:14 PM</p>
          <h1>The chairs on the roof</h1>
          <p>Open two-person scene · Mara as Ellis Vale · 03:12</p>
        </div>
        <div class="review-score">
          <span>Director control</span><strong>100<small>%</small></strong><p>Every AI entrance was explicitly cued.</p>
        </div>
      </header>

      <section class="review-summary-grid">
        <article><span class="summary-icon">${icon("spark")}</span><div><strong>6</strong><small>Playable offers</small></div><p>Four accepted and added new information.</p></article>
        <article><span class="summary-icon">${icon("clock")}</span><div><strong>1.2s</strong><small>Average response</small></div><p>Two responses may have arrived too quickly.</p></article>
        <article><span class="summary-icon">${icon("session")}</span><div><strong>2</strong><small>Strong callbacks</small></div><p>Both returned to established scene details.</p></article>
      </section>

      <div class="review-layout">
        <section class="review-transcript panel-card">
          <div class="panel-heading">
            <div><p class="eyebrow">Scene timeline</p><h2>Transcript and moments</h2></div>
            <button class="text-button" type="button" data-action="show-toast" data-message="Audio playback is not connected in this prototype.">${icon("play")} Play scene</button>
          </div>
          <div class="playback-bar">
            <button type="button" aria-label="Play">${icon("play")}</button>
            <span class="playback-wave">${Array.from({ length: 44 }, (_, index) => `<i style="--h:${24 + ((index * 17) % 68)}%"></i>`).join("")}</span>
            <time>00:00 / 03:12</time>
          </div>
          <div class="review-lines">
            ${transcript
              .map(
                (line) => `
                  <article class="review-line ${line.type === "ai" ? "review-line--ai" : ""}">
                    <time>${line.time}</time>
                    <div><span>${line.speaker}</span><p>${line.text}</p>
                    ${line.tag ? `<button class="moment-tag" type="button" data-action="toggle-moment">${icon("spark")} ${line.tag}</button>` : `<button class="add-moment" type="button" data-action="toggle-moment">${icon("plus")} Mark moment</button>`}
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
        </section>

        <aside class="review-notes">
          <section class="panel-card">
            <p class="eyebrow">Director note</p>
            <h2>Session note</h2>
            <textarea rows="5" placeholder="Give one specific, playable note…">Let the silence after a family reveal breathe before adding the next mystery.</textarea>
            <button class="button button--ghost button--full" type="button" data-action="save-note">${icon("check")} Save note</button>
          </section>
          <section class="panel-card profile-change">
            <p class="eyebrow">Performer development</p>
            <h2>Proposed for ${performer.name} v5</h2>
            <p>Nothing changes until you approve it.</p>
            <div class="suggestion-list">
              ${suggestions
                .map(
                  (suggestion) => `
                    <article class="suggestion" data-suggestion="${suggestion.id}">
                      <span class="suggestion-type">${suggestion.type}</span>
                      <strong>${suggestion.title}</strong>
                      <p>${suggestion.reason}</p>
                      <div><button type="button" data-action="reject-suggestion">${icon("close")} Skip</button><button type="button" data-action="accept-suggestion">${icon("check")} Accept</button></div>
                    </article>
                  `,
                )
                .join("")}
            </div>
            <button class="button button--coral button--full" type="button" data-action="create-version" disabled>Save approved notes as v5 ${icon("arrow")}</button>
          </section>
        </aside>
      </div>
    </main>
  `;
  return studioShell(content, "sessions");
}

export function renderFlows() {
  const content = `
    <main class="studio-page flows-page" id="main-content">
      ${pageHeader({
        eyebrow: "Advanced studio",
        title: "Flows",
        copy: "Reusable paths for listening, reasoning, human approval, and performance output. The graph stays backstage unless you ask to see it.",
        action: `<span class="prototype-pill">Concept preview</span>`,
      })}

      <section class="flow-principle">
        <div><span class="flow-principle-icon">${icon("flow")}</span><p class="eyebrow">Live-output rule</p><h2>Manual approval before output</h2></div>
        <p>Every live flow has a visible gate before an AI performer speaks or stage equipment changes. Directors can hold, redirect, or stop the path at any time.</p>
      </section>

      <div class="flow-grid">
        ${flows
          .map(
            (flow, flowIndex) => `
              <article class="flow-card">
                <div class="flow-card-top"><span class="flow-index">0${flowIndex + 1}</span><span class="soft-badge">${flow.status}</span></div>
                <h2>${flow.name}</h2>
                <p>${flow.description}</p>
                <div class="node-chain">
                  ${flow.nodes
                    .map(
                      (node, nodeIndex) => `
                        <span class="${node.toLowerCase().includes("cue") || node.toLowerCase().includes("approve") ? "is-gate" : ""}"><i>${nodeIndex + 1}</i>${node}</span>
                        ${nodeIndex < flow.nodes.length - 1 ? icon("arrow") : ""}
                      `,
                    )
                    .join("")}
                </div>
                <button class="text-link" type="button" data-action="show-toast" data-message="${flow.name} will become an editable template.">Inspect flow ${icon("arrow")}</button>
              </article>
            `,
          )
          .join("")}
      </div>

      <section class="stage-safety">
        <div class="stage-safety-visual">
          <div class="stage-lamp stage-lamp--one"></div><div class="stage-lamp stage-lamp--two"></div>
          <span class="approval-gate">${icon("check")} Operator approved</span>
          <div class="stage-beam"></div>
        </div>
        <div>
          <p class="eyebrow">Responsive stage</p>
          <h2>Stage-output approval</h2>
          <p>Lighting, sound, and projection flows should end at an operator approval gate before talking to OSC, MIDI, DMX, or another physical output.</p>
          <ul class="check-list">
            <li>${icon("check")} Preview every cue before output</li>
            <li>${icon("check")} Global blackout and audio-stop controls</li>
            <li>${icon("check")} A complete event and approval log</li>
          </ul>
        </div>
      </section>
    </main>
  `;
  return studioShell(content, "flows");
}

export function renderCollection(route) {
  const configs = {
    characters: {
      eyebrow: "Roles, wants, and points of view",
      title: "Characters",
      copy: "Characters are temporary roles cast onto reusable AI performers.",
      action: "New character",
    },
    games: {
      eyebrow: "Playable structures",
      title: "Games",
      copy: "Game contracts define rules, timing, participation, inputs, outputs, and boundaries.",
      action: "New game",
    },
    sessions: {
      eyebrow: "Company history",
      title: "Sessions",
      copy: "Review scenes and shows, keep notes, and compare performer and flow versions over time.",
      action: "New session",
    },
    shows: {
      eyebrow: "Productions and classes",
      title: "Shows",
      copy: "Assemble human cast, AI performers, characters, games, and flows in one workspace.",
      action: "New show",
    },
    settings: {
      eyebrow: "Studio preferences",
      title: "Settings",
      copy: "Audio, privacy, and team controls will live here as the prototype becomes connected.",
      action: "Save settings",
    },
  };
  const config = configs[route] || configs.games;

  let body = "";
  if (route === "characters") {
    body = `
      <div class="collection-grid">
        ${characters.map((character) => `<article class="collection-card character-card"><span class="character-glyph">${icon("masks")}</span><p class="card-kicker">${character.voice}</p><h2>${character.name}</h2><p>${character.seed}</p><div><span>Cast in 2 sessions</span><button class="circle-link" type="button" aria-label="Open ${character.name}">${icon("arrow")}</button></div></article>`).join("")}
        <button class="new-card" type="button" data-action="show-toast" data-message="Character creation is not implemented in this prototype."><span>${icon("plus")}</span><strong>Create a character</strong><small>Start with one sentence</small></button>
      </div>
    `;
  } else if (route === "games") {
    body = `<div class="collection-grid">${games.map((game) => `<article class="collection-card game-library-card"><span class="game-icon">${icon(game.icon === "spark" ? "spark" : "session")}</span><p class="card-kicker">${game.eyebrow}</p><h2>${game.name}</h2><p>${game.description}</p><div><span>${game.duration} · ${game.difficulty}</span><a class="circle-link" href="#/session/setup" aria-label="Use ${game.name}">${icon("arrow")}</a></div></article>`).join("")}</div>`;
  } else if (route === "sessions") {
    body = `<div class="session-list session-list--page">${recentSessions.map((session, index) => `<a class="session-row" href="${index === 0 ? "#/session/review" : "#/sessions"}"><span class="session-play">${icon("play")}</span><span class="session-main"><strong>${session.title}</strong><small>${session.meta}</small></span><span class="session-duration">${session.duration}</span><span class="session-status">${session.status}</span>${icon("chevron")}</a>`).join("")}</div>`;
  } else if (route === "shows") {
    body = `
      <div class="show-feature">
        <div><span class="soft-badge">Draft</span><p class="eyebrow">Example show</p><h2>Coastal Signals</h2><p>A human + AI long-form about a town that receives broadcasts from its possible futures.</p><div class="show-meta"><span>${icon("users")} 5 human · 2 AI</span><span>${icon("session")} 4 games</span><span>${icon("flow")} 1 flow</span></div><button class="button button--cream" type="button" data-action="show-toast" data-message="The show workspace is not implemented in this prototype.">Open show ${icon("arrow")}</button></div>
        <div class="show-poster"><span>COASTAL</span><span>SIGNALS</span><i></i><small>A Riverglass experiment</small></div>
      </div>
    `;
  } else {
    body = `
      <div class="settings-grid">
        <section class="panel-card"><p class="eyebrow">Privacy defaults</p><h2>Room consent</h2><label class="toggle-row"><span><strong>Show listening indicator</strong><small>Always visible while room audio is active</small></span><input type="checkbox" checked disabled /></label><label class="toggle-row"><span><strong>Require recording consent</strong><small>Confirm before saving room audio</small></span><input type="checkbox" checked disabled /></label></section>
        <section class="panel-card"><p class="eyebrow">Prototype connection</p><h2>Services</h2><div class="service-row"><span>${icon("mic")}</span><div><strong>Speech input</strong><small>Not connected</small></div><i></i></div><div class="service-row"><span>${icon("spark")}</span><div><strong>Language model</strong><small>Not connected</small></div><i></i></div><div class="service-row"><span>${icon("sound")}</span><div><strong>Voice output</strong><small>Not connected</small></div><i></i></div></section>
      </div>
    `;
  }

  const actionHref = route === "sessions" ? "#/session/setup" : "";
  const content = `
    <main class="studio-page" id="main-content">
      ${pageHeader({
        eyebrow: config.eyebrow,
        title: config.title,
        copy: config.copy,
        action: actionHref
          ? `<a class="button button--ink" href="${actionHref}">${icon("plus")} ${config.action}</a>`
          : `<button class="button button--ink" type="button" data-action="show-toast" data-message="${config.action} is part of the next workshop.">${icon(route === "settings" ? "check" : "plus")} ${config.action}</button>`,
      })}
      ${body}
    </main>
  `;
  return studioShell(content, route);
}

export function renderNotFound() {
  return studioShell(
    `<main class="empty-page" id="main-content"><span>${icon("masks")}</span><p class="eyebrow">Scene not found</p><h1>That entrance wasn’t in the run.</h1><p>Return to the studio and take it from the top.</p><a class="button button--coral" href="#/studio">Back to studio ${icon("arrow")}</a></main>`,
    "",
  );
}
