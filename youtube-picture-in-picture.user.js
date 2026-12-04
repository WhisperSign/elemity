// ==UserScript==
// @name        YouTube Picture-in-Picture (Grok)
// @description Add a Picture-in-Picture button next to Like/Share on YouTube (supports Compactify mobile action bar)
// @author      dinoosauro, WhisperSign
// @license     MIT
// @match       *://*.youtube.com/*
// @version     1.2.1
// @namespace   https://github.com/WhisperSign/elemity
// @homepageURL https://github.com/WhisperSign/elemity
// @downloadURL https://raw.githubusercontent.com/WhisperSign/elemity/main/youtube-picture-in-picture.user.js
// @updateURL   https://raw.githubusercontent.com/WhisperSign/elemity/main/youtube-picture-in-picture.user.js
// @run-at      document-idle
// ==/UserScript==

(() => {
    "use strict";

    const BUTTON_ID = "yt-pip-userscript-btn";
    const STYLE_ID = "yt-pip-userscript-style";
    const PIP_PATH =
        "M2 6.25C2 4.45507 3.45507 3 5.25 3H18.75C20.5449 3 22 4.45507 22 6.25V12H20.5V6.25C20.5 5.2835 19.7165 4.5 18.75 4.5H5.25C4.2835 4.5 3.5 5.2835 3.5 6.25V15.75C3.5 16.7165 4.2835 17.5 5.25 17.5H11V19H5.25C3.45507 19 2 17.5449 2 15.75V6.25ZM14 13C12.8954 13 12 13.8954 12 15V20C12 21.1046 12.8954 22 14 22H21C22.1046 22 23 21.1046 23 20V15C23 13.8954 22.1046 13 21 13H14Z";

    // Compactify hides action chips with Hidden/Unmeasured when Subscribe is wide.
    // Never clone YouTube custom elements — that can break Lit reconciliation on iOS.

    function ensureStyles() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
/* Keep Compactify Like/Share row visible instead of display:none / opacity:0 */
.ytCompactifyVideoActionBarViewModelActionButtons{
  overflow-x:auto !important;
  overflow-y:hidden !important;
  min-width:0 !important;
  scrollbar-width:none;
}
.ytCompactifyVideoActionBarViewModelActionButtons::-webkit-scrollbar{display:none}
.ytCompactifyVideoActionBarViewModelHidden{
  display:flex !important;
}
.ytCompactifyVideoActionBarViewModelUnmeasured{
  opacity:1 !important;
  pointer-events:auto !important;
}

#${BUTTON_ID}{
  display:inline-flex !important;
  align-items:center;
  justify-content:center;
  flex:0 0 auto;
  box-sizing:border-box;
  width:48px;
  height:36px;
  margin:0;
  padding:0;
  border:0;
  border-radius:18px;
  background:rgba(255,255,255,.1);
  color:inherit;
  cursor:pointer;
  -webkit-tap-highlight-color:transparent;
}
#${BUTTON_ID}:active{opacity:.75}
#${BUTTON_ID} svg{width:24px;height:24px;display:block;fill:currentColor;pointer-events:none}
html:not([dark]) #${BUTTON_ID}{background:rgba(0,0,0,.05)}
ytd-watch-metadata #${BUTTON_ID}{
  width:auto;
  min-width:36px;
  height:36px;
  padding:0 12px;
  background:var(--yt-spec-badge-chip-background, rgba(0,0,0,.05));
}
`;
        (document.head || document.documentElement).appendChild(style);
    }

    function isUsable(el) {
        if (!el || !el.isConnected) return false;
        const rect = el.getBoundingClientRect();
        if (rect.width < 8 || rect.height < 8) return false;
        const style = getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) {
            return false;
        }
        return true;
    }

    function findActionBar() {
        return (
            document.querySelector(".ytCompactifyVideoActionBarViewModelActionButtons") ||
            document.querySelector(".slim-video-action-bar-actions") ||
            document.querySelector("ytd-watch-metadata #top-level-buttons-computed") ||
            document.querySelector("like-button-view-model")?.parentElement ||
            null
        );
    }

    function findSubscribeMount() {
        return (
            document.querySelector(".ytCompactChannelBarViewModelButtons") ||
            document.querySelector(".ytCompactifyVideoActionBarViewModelChannelBarContainer") ||
            document.querySelector("yt-compactify-video-action-bar-view-model") ||
            document.querySelector(".slim-subscribe-button")?.parentElement ||
            document.querySelector("ytm-slim-video-action-bar-renderer") ||
            document.querySelector("ytm-slim-video-metadata-section-renderer") ||
            null
        );
    }

    function unhideCompactifyButtons() {
        const root =
            document.querySelector("yt-compactify-video-action-bar-view-model") ||
            document.querySelector(".ytCompactifyVideoActionBarViewModelActionButtons");
        if (!root) return;
        const nodes = [
            root,
            ...root.querySelectorAll(
                ".ytCompactifyVideoActionBarViewModelHidden, .ytCompactifyVideoActionBarViewModelUnmeasured"
            ),
        ];
        for (const node of nodes) {
            node.classList.remove(
                "ytCompactifyVideoActionBarViewModelHidden",
                "ytCompactifyVideoActionBarViewModelUnmeasured"
            );
        }
    }

    function buildPipIcon() {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", "24");
        svg.setAttribute("height", "24");
        svg.setAttribute("aria-hidden", "true");
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", PIP_PATH);
        svg.append(path);
        return svg;
    }

    function buildPipButton() {
        const btn = document.createElement("button");
        btn.id = BUTTON_ID;
        btn.type = "button";
        btn.setAttribute("data-yt-pip", "1");
        btn.setAttribute("aria-label", "Picture-in-Picture");
        btn.title = "Picture-in-Picture";
        btn.append(buildPipIcon());
        btn.addEventListener(
            "click",
            (event) => {
                event.preventDefault();
                event.stopPropagation();
                togglePictureInPicture();
            },
            true
        );
        return btn;
    }

    function togglePictureInPicture() {
        const video = document.querySelector(
            "ytd-player video, ytm-player video, video.html5-main-video, #movie_player video, video"
        );
        if (!video) return;

        if (document.pictureInPictureElement) {
            document.exitPictureInPicture().catch(() => {});
            return;
        }
        if (!document.pictureInPictureEnabled || typeof video.requestPictureInPicture !== "function") {
            return;
        }
        video.requestPictureInPicture().catch(() => {});
    }

    function placeInActionBar(btn, bar) {
        const overflow = bar.querySelector(":scope > yt-overflow-menu-button-view-model");
        if (overflow) {
            bar.insertBefore(btn, overflow);
            return;
        }
        const share = Array.from(bar.querySelectorAll(":scope > button-view-model")).find((el) => {
            const label = el.querySelector("button")?.getAttribute("aria-label") || "";
            return /share|поделиться|teilen|compartir|partager|共有|공유/i.test(label);
        });
        if (share) {
            share.after(btn);
            return;
        }
        bar.append(btn);
    }

    function ensureButton() {
        if (!location.pathname.includes("/watch")) return;
        ensureStyles();
        unhideCompactifyButtons();

        const existing = document.getElementById(BUTTON_ID);
        const actionBar = findActionBar();
        const actionBarUsable = isUsable(actionBar);
        const mount = actionBarUsable ? actionBar : findSubscribeMount();
        if (!mount) return;

        if (existing && mount.contains(existing) && isUsable(existing)) return;
        if (existing) existing.remove();

        const btn = buildPipButton();
        if (actionBarUsable) {
            placeInActionBar(btn, actionBar);
        } else {
            mount.append(btn);
        }
    }

    let scheduled = false;
    function scheduleEnsure() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            try {
                ensureButton();
            } catch (_) {
                // Never let userscript errors break YouTube UI.
            }
        });
    }

    const observer = new MutationObserver(scheduleEnsure);
    observer.observe(document.documentElement, { childList: true, subtree: true });

    document.addEventListener("yt-navigate-finish", scheduleEnsure, true);
    document.addEventListener("yt-page-data-updated", scheduleEnsure, true);

    scheduleEnsure();
    setInterval(scheduleEnsure, 1500);
})();
