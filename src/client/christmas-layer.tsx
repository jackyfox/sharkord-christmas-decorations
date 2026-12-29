
import { useEffect, useMemo, useRef, useState } from "react";
import { PluginSlot } from "@sharkord/plugin-sdk";
import {
  useUserData,
  type TPluginComponentsMapBySlotId,
} from "@sharkord/plugin-sdk/client";
import { ChristmasSettings } from "./christmas-settings";
import { resolvePreferences, type TChristmasContract } from "./settings";

const STYLE_ID = "christmas-decorations-style";
const ROOT_ID = "christmas-decorations-root";

const css = `

#christmas-decorations-root {
  position: fixed;
  inset: 0;
  z-index: 9998;
  pointer-events: none;
  overflow: hidden;
  contain: strict;
}

#christmas-decorations-root canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* =========================
   GARLAND
   ========================= */

#christmas-decorations-root .cd-garland {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 43px;
  filter: drop-shadow(0 2px 5px rgba(0,0,0,.35));
}

#christmas-decorations-root .cd-wire {
  position: absolute;
  left: -2%;
  right: -2%;
  top: -19px;
  height: 40px;
  border-bottom: 2px solid rgba(35,45,34,.9);
  border-radius: 0 0 50% 50%;
}

#christmas-decorations-root .cd-bulb {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  width: 9px;
  height: 13px;
  border-radius: 50% 50% 45% 45%;

  background:
    radial-gradient(
      ellipse at 30% 22%,
      rgba(255,255,255,.95) 0%,
      rgba(255,255,255,.35) 17%,
      transparent 42%
    ),
    var(--cd-color);

  box-shadow:
    0 0 5px 1px var(--cd-glow),
    0 0 13px 3px var(--cd-glow),
    inset -2px -2px 3px rgba(0,0,0,.25),
    inset 1px 1px 2px rgba(255,255,255,.5);

  animation: cd-twinkle 2.2s ease-in-out infinite alternate;
}

/* Металлический цоколь */
#christmas-decorations-root .cd-bulb::before {
  content: "";
  position: absolute;
  left: 2px;
  top: -4px;
  width: 5px;
  height: 4px;
  border-radius: 2px 2px 0 0;
  background: linear-gradient(
    90deg,
    #777,
    #dedede 45%,
    #777
  );
}

/* Маленький блик на стекле */
#christmas-decorations-root .cd-bulb::after {
  content: "";
  position: absolute;
  left: 2px;
  top: 3px;
  width: 2px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255,255,255,.8);
  filter: blur(.3px);
}

#christmas-decorations-root .cd-bulb:nth-child(3n) {
  animation-delay: -.7s;
}

#christmas-decorations-root .cd-bulb:nth-child(3n + 1) {
  animation-delay: -1.2s;
}

@keyframes cd-twinkle {
  from {
    opacity: .7;
    filter: brightness(.85);
  }
  to {
    opacity: 1;
    filter: brightness(1.3);
  }
}

/* =========================
   FROST
   ========================= */

#christmas-decorations-root .cd-frost {
  position: absolute;
  inset: 0;

  box-shadow:
    inset 0 0 35px 8px rgba(190,225,255,.13),
    inset 0 0 90px 20px rgba(190,225,255,.09),
    inset 0 0 180px 35px rgba(190,225,255,.045);
}

/* Тонкая морозная кайма */
#christmas-decorations-root .cd-frost::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid rgba(215,240,255,.12);
  box-shadow:
    inset 0 0 12px rgba(220,245,255,.12),
    inset 0 0 3px rgba(255,255,255,.2);
}

/* Угловые скопления инея */
#christmas-decorations-root .cd-corner {
  position: absolute;
  width: 190px;
  height: 145px;
  opacity: .42;

  background:
    radial-gradient(
      ellipse at top left,
      rgba(230,247,255,.48),
      rgba(190,225,255,.15) 35%,
      transparent 75%
    );
}

/* Кристаллические веточки */
#christmas-decorations-root .cd-corner::before {
  content: "";
  position: absolute;
  inset: 0;

  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 190 145'%3E%3Cg fill='none' stroke='%23eaf8ff' stroke-linecap='round' stroke-linejoin='round'%3E%3Cg stroke-width='1.5' opacity='.9'%3E%3Cpath d='M0 0 C28 18 43 40 77 78 S119 118 155 145'/%3E%3Cpath d='M20 14 L9 30 M20 14 L39 13 M42 36 L29 52 M42 36 L61 34 M64 60 L50 75 M64 60 L83 58 M87 83 L73 99 M87 83 L105 80 M112 109 L99 124 M112 109 L130 106'/%3E%3Cpath d='M9 30 L5 43 M9 30 L20 34 M29 52 L25 65 M29 52 L40 56 M50 75 L46 88 M50 75 L61 79 M73 99 L69 112 M73 99 L84 103 M99 124 L95 137 M99 124 L110 128'/%3E%3C/g%3E%3Cg stroke-width='1' opacity='.65'%3E%3Cpath d='M0 28 L17 43 L30 61 M0 54 L20 70 L36 88 M0 83 L19 98 L34 116 M34 0 L48 17 L64 32 M65 0 L78 18 L93 34'/%3E%3Cpath d='M17 43 L14 55 M17 43 L29 43 M20 70 L17 82 M20 70 L32 70 M19 98 L16 110 M19 98 L31 98 M48 17 L45 29 M48 17 L60 17 M78 18 L75 30 M78 18 L90 18'/%3E%3C/g%3E%3C/g%3E%3Cg fill='%23fff' opacity='.8'%3E%3Ccircle cx='20' cy='14' r='1.5'/%3E%3Ccircle cx='42' cy='36' r='1.3'/%3E%3Ccircle cx='64' cy='60' r='1.5'/%3E%3Ccircle cx='87' cy='83' r='1.3'/%3E%3Ccircle cx='112' cy='109' r='1.5'/%3E%3C/g%3E%3C/svg%3E");

  background-repeat: no-repeat;
  background-size: 100% 100%;

  filter: drop-shadow(0 0 2px rgba(210,240,255,.45));
}

#christmas-decorations-root .cd-corner.tr {
  right: 0;
  top: 0;
  transform: scaleX(-1);
}

#christmas-decorations-root .cd-corner.bl {
  left: 0;
  bottom: 0;
  transform: scaleY(-1);
}

#christmas-decorations-root .cd-corner.br {
  right: 0;
  bottom: 0;
  transform: scale(-1);
}

/* =========================
   SANTA HATS
   ========================= */


.cd-santa-hat {
  position: fixed;
  z-index: 40;
  pointer-events: none;
  transform-origin: center center;

  background:
    radial-gradient(
      circle at 70% 22%,
      #fff 0%,
      #fff 5%,
      #e8edf0 11%,
      rgba(255,255,255,.5) 16%,
      transparent 19%
    );

  filter:
    drop-shadow(0 1px 2px rgba(0,0,0,.4))
    drop-shadow(0 0 2px rgba(255,255,255,.2));
}

/* Красная ткань */
.cd-santa-hat:before {
  content: "";
  position: absolute;
  left: 12%;
  top: 11%;
  width: 76%;
  height: 78%;

  background:
    radial-gradient(
      ellipse at 30% 20%,
      rgba(255,255,255,.3),
      transparent 45%
    ),
    linear-gradient(
      115deg,
      #ef4550 0%,
      #d82b39 42%,
      #a91526 100%
    );

  clip-path: polygon(0 100%, 100% 100%, 74% 0);
  border-radius: 3px;

  box-shadow:
    inset 1px 1px 2px rgba(255,255,255,.3),
    inset -2px -1px 3px rgba(80,0,0,.25);
}

/* Белая меховая опушка */
.cd-santa-hat:after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 92%;
  height: 28%;

  background:
    radial-gradient(
      circle at 15% 30%,
      rgba(255,255,255,.95) 0 1px,
      transparent 2px
    ),
    radial-gradient(
      circle at 55% 65%,
      rgba(205,215,225,.65) 0 1px,
      transparent 2px
    ),
    radial-gradient(
      circle at 85% 25%,
      rgba(255,255,255,.9) 0 1px,
      transparent 2px
    ),
    linear-gradient(
      180deg,
      #fff 0%,
      #f2f5f8 65%,
      #dce3e9 100%
    );

  background-size:
    7px 7px,
    9px 9px,
    6px 6px,
    100% 100%;

  border-radius: 5px;

  box-shadow:
    inset 0 1px 2px rgba(255,255,255,.95),
    inset 0 -2px 3px rgba(120,140,155,.2),
    0 1px 2px rgba(0,0,0,.2);
}


@media (prefers-reduced-motion: reduce) {
  #christmas-decorations-root .cd-bulb {
    animation: none;
  }
}
`;

// ============================================================
// Santa hats: shared positioning manager
// ============================================================

const HAT_WIDTH = 25;
const HAT_HEIGHT = 18;

type HatEntry = {
  element: HTMLElement;
  resizeObserver: ResizeObserver;
};

const activeHats = new Map<HTMLImageElement, HatEntry>();

let hatsEnabled = false;
let hatListenersInstalled = false;
let hatUpdateFrame = 0;

function clearAllHats() {
  if (hatUpdateFrame) {
    window.cancelAnimationFrame(hatUpdateFrame);
    hatUpdateFrame = 0;
  }

  activeHats.forEach((entry) => {
    entry.resizeObserver.disconnect();
    entry.element.remove();
  });
  activeHats.clear();
  removeHatListenersIfUnused();
}

function setHatsEnabled(enabled: boolean) {
  hatsEnabled = enabled;

  if (!enabled) {
    clearAllHats();
    return;
  }

  scheduleHatUpdate();
}

function updateHatPositions() {
  activeHats.forEach(({ element: hat }, img) => {
    if (!img.isConnected) {
      removeHat(img);
      return;
    }

    const rect = img.getBoundingClientRect();

    if (rect.width < 1 || rect.height < 1) {
      hat.style.display = "none";
      return;
    }

    hat.style.display = "block";

    const scale = rect.width / 32;

    const hatWidth = HAT_WIDTH * scale;
    const hatHeight = HAT_HEIGHT * scale;

    hat.style.width = `${hatWidth}px`;
    hat.style.height = `${hatHeight}px`;

    hat.style.left = `${rect.left + (rect.width - hatWidth * 1.3) / 2}px`;
    hat.style.top = `${rect.top - hatHeight * 0.75}px`;

    hat.style.transform = "rotate(-18deg)";
  });
}

function scheduleHatUpdate() {
  if (!hatsEnabled || hatUpdateFrame) return;

  hatUpdateFrame = window.requestAnimationFrame(() => {
    hatUpdateFrame = 0;

    if (!hatsEnabled) return;

    reconcileHatRegistrations();
    updateHatPositions();
  });
}

function installHatListeners() {
  if (hatListenersInstalled) return;

  window.addEventListener("scroll", scheduleHatUpdate, true);
  window.addEventListener("resize", scheduleHatUpdate);

  hatListenersInstalled = true;
}

function removeHatListenersIfUnused() {
  if (activeHats.size > 0 || !hatListenersInstalled) return;

  window.removeEventListener("scroll", scheduleHatUpdate, true);
  window.removeEventListener("resize", scheduleHatUpdate);

  hatListenersInstalled = false;
}

function removeHat(img: HTMLImageElement) {
  const entry = activeHats.get(img);
  if (!entry) return;

  entry.resizeObserver.disconnect();
  entry.element.remove();
  activeHats.delete(img);

  removeHatListenersIfUnused();
}

// ============================================================
// Avatar discovery
// ============================================================

// Original search for member list avatars.
function findAvatar(marker: HTMLElement): HTMLImageElement | null {
  let current = marker.parentElement;
  let depth = 0;

  while (
    current &&
    current !== document.body &&
    depth < 10
  ) {
    const images = current.querySelectorAll<HTMLImageElement>(
      "img.aspect-square.size-full.bg-muted"
    );

    for (const img of images) {
      const rect = img.getBoundingClientRect();

      if (
        rect.width >= 22 &&
        rect.height >= 22 &&
        Math.abs(rect.width - rect.height) <= 8
      ) {
        return img;
      }
    }

    current = current.parentElement;
    depth++;
  }

  return null;
}

// Dedicated search for voice card avatars.
function findVoiceAvatar(marker: HTMLElement): HTMLImageElement | null {
  const card = marker.closest('[class~="group/voice-user-card"]');

  if (!card) return null;

  return card.querySelector<HTMLImageElement>(
    "img.aspect-square.size-full.bg-muted"
  );
}

// ============================================================
// Hat registration and DOM reconciliation
// ============================================================

function registerHat(img: HTMLImageElement): () => void {
  if (activeHats.has(img)) {
    return () => {};
  }

  const hat = document.createElement("span");
  hat.className = "cd-santa-hat";
  hat.setAttribute("aria-hidden", "true");

  document.body.appendChild(hat);

  const resizeObserver = new ResizeObserver(() => {
    scheduleHatUpdate();
  });

  resizeObserver.observe(img);
  activeHats.set(img, { element: hat, resizeObserver });

  installHatListeners();

  return () => removeHat(img);
}

function reconcileHatRegistrations() {
  if (!hatsEnabled) return;

  const markers = document.querySelectorAll<HTMLElement>("[data-cd-hat-scope]");
  const currentAvatars = new Set<HTMLImageElement>();

  markers.forEach((marker) => {
    const scope = marker.dataset.cdHatScope;
    const img = scope === "voice-card"
      ? findVoiceAvatar(marker)
      : scope === "member-list"
        ? findAvatar(marker)
        : null;

    if (img?.isConnected) {
      currentAvatars.add(img);
    }
  });

  // Remove hats whose avatar or React slot has disappeared.
  activeHats.forEach((_entry, img) => {
    if (!currentAvatars.has(img)) {
      removeHat(img);
    }
  });

  // Register avatars that appeared after the initial React effect.
  currentAvatars.forEach((img) => {
    if (!activeHats.has(img)) {
      registerHat(img);
    }
  });
}

// ============================================================
// React component used by the two avatar slots
// ============================================================

type AvatarHatProps = {
  userId: number;
  scope: "member-list" | "voice-card";
};

function AvatarHat({ userId, scope }: AvatarHatProps) {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // The marker may mount before its avatar. The shared observer will retry
    // discovery whenever Sharkord changes the relevant DOM subtree.
    scheduleHatUpdate();

    return () => {
      // Reconcile after React removes this slot's marker.
      scheduleHatUpdate();
    };
  }, [userId, scope]);

  return (
    <span
      ref={markerRef}
      data-cd-hat-scope={scope}
      data-cd-user-id={userId}
      aria-hidden="true"
      style={{ display: "none" }}
    />
  );
}

// ============================================================
// Member list slot
// ============================================================

type MemberListHatProps = {
  userId: number;
};

function MemberListHat({ userId }: MemberListHatProps) {
  return (
    <AvatarHat
      userId={userId}
      scope="member-list"
    />
  );
}

// ============================================================
// Voice user card slot
// ============================================================

type VoiceUserCardHatProps = {
  channelId: number;
  userId: number;
};

function VoiceUserCardHat({
  channelId,
  userId
}: VoiceUserCardHatProps) {
  return (
    <AvatarHat
      key={`${channelId}-${userId}`}
      userId={userId}
      scope="voice-card"
    />
  );
}

// ============================================================
// Main Christmas decorations
// ============================================================

function ChristmasLayer() {
  const { data, loading } = useUserData<TChristmasContract>();
  const prefs = useMemo(() => resolvePreferences(data), [data]);

  const showHats = !loading && prefs.enabled && prefs.hats;
  const showSnow = !loading && prefs.enabled && prefs.snow;
  const showFrost = !loading && prefs.enabled && prefs.frost;
  const showGarland = !loading && prefs.enabled && prefs.garland;
  const showOverlay = showSnow || showFrost || showGarland;
  const anyEnabled = showOverlay || showHats;

  const [rootEl, setRootEl] = useState<HTMLDivElement | null>(null);

  // Inject shared stylesheet while any decoration (including hats) is enabled.
  useEffect(() => {
    if (!anyEnabled) return;

    const existing = document.getElementById(STYLE_ID);
    if (existing) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);

    return () => {
      style.remove();
    };
  }, [anyEnabled]);

  // Mount overlay container only when snow, frost or garland is enabled.
  useEffect(() => {
    if (!showOverlay) {
      setRootEl(null);
      return;
    }

    const existing = document.getElementById(ROOT_ID) as HTMLDivElement | null;
    if (existing) {
      setRootEl(existing);
      return;
    }

    const root = document.createElement("div");
    root.id = ROOT_ID;
    root.setAttribute("aria-hidden", "true");
    document.body.appendChild(root);
    setRootEl(root);

    return () => {
      setRootEl(null);
      root.remove();
    };
  }, [showOverlay]);

  // Garland
  useEffect(() => {
    if (!rootEl || !showGarland) return;

    const garland = document.createElement("div");
    garland.className = "cd-garland";

    const wire = document.createElement("div");
    wire.className = "cd-wire";
    garland.appendChild(wire);

    const bulbColors = [
      ["#ff5555", "rgba(255,75,75,.8)"],
      ["#ffdc70", "rgba(255,215,100,.8)"],
      ["#65e69a", "rgba(80,230,140,.8)"],
      ["#70c8ff", "rgba(90,185,255,.8)"]
    ] as const;

    for (let i = 0; i < 32; i++) {
      const bulb = document.createElement("i");
      bulb.className = "cd-bulb";

      const color = bulbColors[i % bulbColors.length]!;
      const t = i / 31;
      const x = t * 100;

      // Повторяем изгиб провода
      const y = 12 + 10 * (1 - Math.pow(2 * t - 1, 2));

      bulb.style.left = `${x}%`;
      bulb.style.top = `${y}px`;

      bulb.style.setProperty("--cd-color", color[0]);
      bulb.style.setProperty("--cd-glow", color[1]);

      garland.appendChild(bulb);
    }

    rootEl.appendChild(garland);

    return () => {
      garland.remove();
    };
  }, [rootEl, showGarland]);

  // Frost
  useEffect(() => {
    if (!rootEl || !showFrost) return;

    const frost = document.createElement("div");
    frost.className = "cd-frost";

    ["tl", "tr", "bl", "br"].forEach((corner) => {
      const el = document.createElement("div");
      el.className = `cd-corner ${corner}`;
      frost.appendChild(el);
    });

    rootEl.appendChild(frost);

    return () => {
      frost.remove();
    };
  }, [rootEl, showFrost]);

  // Snow
  useEffect(() => {
    if (!rootEl || !showSnow) return;

    const canvas = document.createElement("canvas");
    rootEl.insertBefore(canvas, rootEl.firstChild);

    const ctx = canvas.getContext("2d");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animation = 0;

    const flakes = Array.from({ length: 95 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: 1 + Math.random() * 2.6,
      speed: .45 + Math.random() * 1.15,
      drift: (Math.random() - .5) * .55,
      phase: Math.random() * Math.PI * 2,
      alpha: .35 + Math.random() * .55
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speed;

        flake.x +=
          flake.drift +
          Math.sin(frame / 70 + flake.phase) * .35;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }

        if (flake.x < -8) flake.x = width + 8;
        if (flake.x > width + 8) flake.x = -8;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(245,250,255,${flake.alpha})`;
        ctx.fill();
      }

      frame++;
      animation = window.requestAnimationFrame(draw);
    };

    function drawStatic() {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(245,250,255,${flake.alpha * .7})`;
        ctx.fill();
      }
    }

    resize();

    if (!reducedMotion) {
      draw();
    } else {
      drawStatic();
    }

    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
      canvas.remove();
    };
  }, [rootEl, showSnow]);

  // Santa hats observer
  useEffect(() => {
    if (!showHats) {
      setHatsEnabled(false);
      return;
    }

    // Sharkord frequently rearranges participant cards without scrolling or
    // resizing the window. Observe structural changes and class changes, then
    // coalesce all resulting work into one animation frame.
    const hatDomObserver = new MutationObserver(() => {
      scheduleHatUpdate();
    });

    hatDomObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });

    const handleTransitionEnd = () => scheduleHatUpdate();
    document.addEventListener("transitionend", handleTransitionEnd, true);

    setHatsEnabled(true);

    return () => {
      hatDomObserver.disconnect();
      document.removeEventListener("transitionend", handleTransitionEnd, true);
      setHatsEnabled(false);
    };
  }, [showHats]);

  return null;
}

// ============================================================
// Plugin slot registration
// ============================================================

const components: TPluginComponentsMapBySlotId = {
  [PluginSlot.TOPBAR_RIGHT]: [ChristmasLayer],
  [PluginSlot.MEMBER_LIST_ITEM]: [MemberListHat],
  [PluginSlot.VOICE_USER_CARD]: [VoiceUserCardHat],
  [PluginSlot.USER_SETTINGS]: [ChristmasSettings]
};

export { components };
