// ==UserScript==
// @name         Return YouTube Dislike (Grok)
// @namespace    https://github.com/WhisperSign/elemity
// @version      1.0.4
// @description  Shows like/dislike counts on YouTube mobile Compactify + slim action bars via returnyoutubedislikeapi.com
// @author       WhisperSign (API by returnyoutubedislike.com / Anarios)
// @license      MIT
// @match        *://*.youtube.com/*
// @exclude      *://music.youtube.com/*
// @exclude      *://*.music.youtube.com/*
// @homepageURL  https://github.com/WhisperSign/elemity
// @downloadURL  https://raw.githubusercontent.com/WhisperSign/elemity/main/return-youtube-dislike-mobile.user.js
// @updateURL    https://raw.githubusercontent.com/WhisperSign/elemity/main/return-youtube-dislike-mobile.user.js
// @connect      returnyoutubedislikeapi.com
// @run-at       document-idle
// ==/UserScript==

(() => {
    "use strict";

    const STYLE_ID = "ryd-grok-style";
    const LIKE_COUNT_ID = "ryd-grok-like-count";
    const DISLIKE_COUNT_ID = "ryd-grok-dislike-count";
    const SPACER_ID = "ryd-grok-proximity-spacer";
    const API = "https://returnyoutubedislikeapi.com/votes?videoId=";

    const cache = new Map();
    let lastVideoId = null;
    let inFlight = null;

    function ensureStyles() {
        let style = document.getElementById(STYLE_ID);
        if (!style) {
            style = document.createElement("style");
            style.id = STYLE_ID;
            (document.head || document.documentElement).appendChild(style);
        }
        // Always refresh so upgrades apply without a hard cache wipe.
        style.textContent = `
/* Compactify: keep room for counts next to icons */
.ytCompactifyVideoActionBarViewModelActionButtons{
  overflow-x:auto !important;
  overflow-y:hidden !important;
  align-items:center !important;
}
.ytCompactifyVideoActionBarViewModelHidden{display:flex !important;}
.ytCompactifyVideoActionBarViewModelUnmeasured{opacity:1 !important; pointer-events:auto !important;}

/* Law of proximity: each vote chip is one tight group. */
like-button-view-model.ytCompactifyVideoActionBarViewModelActionButton,
dislike-button-view-model.ytCompactifyVideoActionBarViewModelActionButton,
.slim-video-action-bar-actions > like-button-view-model,
.slim-video-action-bar-actions > dislike-button-view-model{
  min-width:auto !important;
  width:auto !important;
  max-width:none !important;
  margin:0 !important;
  overflow:visible !important;
  flex:0 0 auto !important;
}

.ytCompactifyVideoActionBarViewModelActionButton{
  min-width:36px !important;
}

like-button-view-model button.ryd-grok-has-count,
dislike-button-view-model button.ryd-grok-has-count,
.slim-video-action-bar-actions like-button-view-model button.ryd-grok-has-count,
.slim-video-action-bar-actions dislike-button-view-model button.ryd-grok-has-count{
  display:inline-flex !important;
  align-items:center !important;
  justify-content:center !important;
  gap:2px !important; /* icon + number stay glued */
  width:auto !important;
  min-width:0 !important;
  max-width:none !important;
  overflow:visible !important;
  padding-inline:2px !important;
  box-sizing:border-box !important;
}

like-button-view-model button.ryd-grok-has-count .ytSpecButtonShapeNextIcon,
dislike-button-view-model button.ryd-grok-has-count .ytSpecButtonShapeNextIcon,
like-button-view-model button.ryd-grok-has-count [class*="ButtonShapeNextIcon"],
dislike-button-view-model button.ryd-grok-has-count [class*="ButtonShapeNextIcon"]{
  margin:0 !important;
  margin-inline-end:0 !important;
  padding:0 !important;
}

/* Distinct gap between Like-group and Dislike-group */
#${SPACER_ID}{
  display:block !important;
  flex:0 0 14px !important;
  width:14px !important;
  min-width:14px !important;
  max-width:14px !important;
  height:1px !important;
  margin:0 !important;
  padding:0 !important;
  border:0 !important;
  pointer-events:none !important;
  overflow:hidden !important;
}

/* Standard gap after the Dislike group before PiP / ⋮ */
dislike-button-view-model.ytCompactifyVideoActionBarViewModelActionButton,
.slim-video-action-bar-actions > dislike-button-view-model{
  margin-inline-end:8px !important;
}

#${LIKE_COUNT_ID},
#${DISLIKE_COUNT_ID},
.ryd-grok-count{
  display:inline-block !important;
  position:relative !important;
  z-index:1 !important;
  font-size:1.2rem !important;
  line-height:1.4rem !important;
  font-weight:500 !important;
  color:inherit !important;
  white-space:nowrap !important;
  pointer-events:none !important;
  letter-spacing:-0.02em !important;
  margin:0 !important;
  padding:0 !important;
}
`;
    }

    function getVideoId() {
        const url = new URL(location.href);
        if (url.pathname.startsWith("/shorts/")) {
            return url.pathname.split("/")[2] || null;
        }
        if (!url.pathname.includes("/watch")) return null;
        return url.searchParams.get("v");
    }

    function formatCount(n) {
        const num = Number(n);
        if (!Number.isFinite(num)) return "";
        // Compact Latin suffixes so Russian "тыс./млн" never appear on the chips.
        const trim = (value) => String(value).replace(/\.0$/, "");
        if (num >= 1e9) return `${trim((num / 1e9).toFixed(1))}B`;
        if (num >= 1e6) return `${trim((num / 1e6).toFixed(1))}M`;
        if (num >= 1e3) return `${trim((num / 1e3).toFixed(1))}K`;
        return String(Math.round(num));
    }

    function findActionBar() {
        return (
            document.querySelector(".ytCompactifyVideoActionBarViewModelActionButtons") ||
            document.querySelector(".slim-video-action-bar-actions") ||
            document.querySelector("ytd-watch-metadata #top-level-buttons-computed") ||
            null
        );
    }

    function findLikeHost(bar = findActionBar()) {
        return (
            bar?.querySelector(":scope > like-button-view-model") ||
            document.querySelector("like-button-view-model") ||
            null
        );
    }

    function findDislikeHost(bar = findActionBar()) {
        return (
            bar?.querySelector(":scope > dislike-button-view-model") ||
            document.querySelector("dislike-button-view-model") ||
            null
        );
    }

    function ensureCountSpan(host, id) {
        if (!host) return null;
        const button = host.querySelector("button");
        if (!button) return null;

        let span = button.querySelector(`#${id}, .ryd-grok-count[data-ryd-id="${id}"]`);
        if (!span) {
            span = document.getElementById(id);
            if (span && !button.contains(span)) span.remove();
            span = document.createElement("span");
            span.id = id;
            span.className = "ryd-grok-count";
            span.setAttribute("data-ryd-id", id);
            span.setAttribute("aria-hidden", "true");
            // Place after the icon, before touch-feedback if present.
            const touch = button.querySelector("yt-touch-feedback-shape");
            if (touch) button.insertBefore(span, touch);
            else button.append(span);
        }

        button.classList.add("ryd-grok-has-count");
        // Prefer icon+text look over pure icon-button when counts exist.
        button.classList.remove("ytSpecButtonShapeNextIconButton");
        button.classList.add("ytSpecButtonShapeNextIconLeading");
        return span;
    }

    function setCount(host, id, value) {
        const span = ensureCountSpan(host, id);
        if (!span) return false;
        const text = formatCount(value);
        if (span.textContent !== text) span.textContent = text;
        return true;
    }

    function ensureProximitySpacer(likeHost, dislikeHost) {
        if (!likeHost || !dislikeHost || likeHost.parentElement !== dislikeHost.parentElement) {
            document.getElementById(SPACER_ID)?.remove();
            return;
        }
        let spacer = document.getElementById(SPACER_ID);
        if (!spacer) {
            spacer = document.createElement("span");
            spacer.id = SPACER_ID;
            spacer.setAttribute("aria-hidden", "true");
            spacer.setAttribute("data-ryd-proximity", "1");
        }
        // Insert only — never relocate YouTube's like/dislike hosts.
        if (likeHost.nextElementSibling !== spacer) {
            likeHost.after(spacer);
        }
    }

    function unhideCompactify() {
        const root =
            document.querySelector("yt-compactify-video-action-bar-view-model") ||
            document.querySelector(".ytCompactifyVideoActionBarViewModelActionButtons");
        if (!root) return;
        for (const node of [
            root,
            ...root.querySelectorAll(
                ".ytCompactifyVideoActionBarViewModelHidden, .ytCompactifyVideoActionBarViewModelUnmeasured"
            ),
        ]) {
            if (node.classList?.contains("yt-pip-hide-share")) continue;
            node.classList.remove(
                "ytCompactifyVideoActionBarViewModelHidden",
                "ytCompactifyVideoActionBarViewModelUnmeasured"
            );
        }
    }

    async function fetchVotes(videoId) {
        if (cache.has(videoId)) return cache.get(videoId);
        if (inFlight?.videoId === videoId) return inFlight.promise;

        const promise = fetch(API + encodeURIComponent(videoId), {
            credentials: "omit",
            cache: "no-store",
        })
            .then((r) => {
                if (!r.ok) throw new Error(`RYD HTTP ${r.status}`);
                return r.json();
            })
            .then((data) => {
                const votes = {
                    likes: Number(data.likes) || 0,
                    dislikes: Number(data.dislikes) || 0,
                };
                cache.set(videoId, votes);
                return votes;
            })
            .finally(() => {
                if (inFlight?.videoId === videoId) inFlight = null;
            });

        inFlight = { videoId, promise };
        return promise;
    }

    async function render() {
        if (location.pathname.startsWith("/shorts")) return;
        const videoId = getVideoId();
        if (!videoId) return;

        ensureStyles();
        unhideCompactify();

        const likeHost = findLikeHost();
        const dislikeHost = findDislikeHost();
        if (!likeHost && !dislikeHost) return;

        if (videoId !== lastVideoId) {
            lastVideoId = videoId;
        }

        try {
            const votes = await fetchVotes(videoId);
            if (getVideoId() !== videoId) return;
            setCount(likeHost, LIKE_COUNT_ID, votes.likes);
            setCount(dislikeHost, DISLIKE_COUNT_ID, votes.dislikes);
            ensureProximitySpacer(likeHost, dislikeHost);
            unhideCompactify();
        } catch (_) {
            // Keep UI intact if API is unreachable.
        }
    }

    let scheduled = false;
    function schedule() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            render().catch(() => {});
        });
    }

    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, { childList: true, subtree: true });

    document.addEventListener("yt-navigate-finish", schedule, true);
    document.addEventListener("yt-page-data-updated", schedule, true);
    window.addEventListener("historyChanged", schedule, true);

    const oldPush = history.pushState;
    history.pushState = function pushState() {
        const ret = oldPush.apply(this, arguments);
        window.dispatchEvent(new Event("historyChanged"));
        return ret;
    };
    window.addEventListener("popstate", () => window.dispatchEvent(new Event("historyChanged")));

    schedule();
    setInterval(schedule, 2000);
})();
