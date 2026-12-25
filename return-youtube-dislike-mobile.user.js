// ==UserScript==
// @name         Return YouTube Dislike (Grok)
// @namespace    https://github.com/WhisperSign/elemity
// @version      1.0.7
// @description  Shows like/dislike counts on YouTube mobile Compactify, slim bars, and the new desktop watch UI via returnyoutubedislikeapi.com
// @author       WhisperSign (API by returnyoutubedislike.com / Anarios)
// @license      MIT
// @match        *://*.youtube.com/*
// @exclude      *://music.youtube.com/*
// @exclude      *://*.music.youtube.com/*
// @homepageURL  https://github.com/WhisperSign/elemity
// @downloadURL  https://raw.githubusercontent.com/WhisperSign/elemity/main/return-youtube-dislike-mobile.user.js
// @updateURL    https://raw.githubusercontent.com/WhisperSign/elemity/main/return-youtube-dislike-mobile.user.js
// @connect      returnyoutubedislikeapi.com
// @grant        GM.xmlHttpRequest
// @grant        GM_xmlhttpRequest
// @inject-into  auto
// @run-at       document-idle
// ==/UserScript==

(() => {
    "use strict";

    const STYLE_ID = "ryd-grok-style";
    const LIKE_COUNT_ID = "ryd-grok-like-count";
    const DISLIKE_COUNT_ID = "ryd-grok-dislike-count";
    const NATIVE_COUNT_HIDDEN = "ryd-grok-native-count-hidden";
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
        if (style.dataset.rydReady === "1") return;
        style.dataset.rydReady = "1";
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
.slim-video-action-bar-actions > like-button-view-model{
  min-width:auto !important;
  width:auto !important;
  max-width:none !important;
  margin-block:0 !important;
  margin-inline:0 14px !important; /* tight icon+count, then a clear gap before dislike */
  overflow:visible !important;
  flex:0 0 auto !important;
}
dislike-button-view-model.ytCompactifyVideoActionBarViewModelActionButton,
.slim-video-action-bar-actions > dislike-button-view-model{
  min-width:auto !important;
  width:auto !important;
  max-width:none !important;
  margin-block:0 !important;
  margin-inline:0 8px !important;
  overflow:visible !important;
  flex:0 0 auto !important;
}

.ytCompactifyVideoActionBarViewModelActionButton{
  min-width:36px !important;
}

.ytCompactifyVideoActionBarViewModelActionButtons like-button-view-model button.ryd-grok-has-count,
.ytCompactifyVideoActionBarViewModelActionButtons dislike-button-view-model button.ryd-grok-has-count,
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

.ytCompactifyVideoActionBarViewModelActionButtons like-button-view-model button.ryd-grok-has-count .ytSpecButtonShapeNextIcon,
.ytCompactifyVideoActionBarViewModelActionButtons dislike-button-view-model button.ryd-grok-has-count .ytSpecButtonShapeNextIcon,
.slim-video-action-bar-actions like-button-view-model button.ryd-grok-has-count .ytSpecButtonShapeNextIcon,
.slim-video-action-bar-actions dislike-button-view-model button.ryd-grok-has-count .ytSpecButtonShapeNextIcon,
.ytCompactifyVideoActionBarViewModelActionButtons like-button-view-model button.ryd-grok-has-count [class*="ButtonShapeNextIcon"],
.ytCompactifyVideoActionBarViewModelActionButtons dislike-button-view-model button.ryd-grok-has-count [class*="ButtonShapeNextIcon"],
.slim-video-action-bar-actions like-button-view-model button.ryd-grok-has-count [class*="ButtonShapeNextIcon"],
.slim-video-action-bar-actions dislike-button-view-model button.ryd-grok-has-count [class*="ButtonShapeNextIcon"]{
  margin:0 !important;
  margin-inline-end:0 !important;
  padding:0 !important;
}

.ytCompactifyVideoActionBarViewModelActionButtons #${LIKE_COUNT_ID},
.ytCompactifyVideoActionBarViewModelActionButtons #${DISLIKE_COUNT_ID},
.slim-video-action-bar-actions #${LIKE_COUNT_ID},
.slim-video-action-bar-actions #${DISLIKE_COUNT_ID}{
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

/* Desktop watch page: keep the segmented pill, replace тыс. and add dislike count */
ytd-watch-metadata .${NATIVE_COUNT_HIDDEN}{
  display:none !important;
}
ytd-watch-metadata segmented-like-dislike-button-view-model,
ytd-watch-metadata like-button-view-model,
ytd-watch-metadata dislike-button-view-model{
  width:auto !important;
  max-width:none !important;
  overflow:visible !important;
}
ytd-watch-metadata like-button-view-model button.ryd-grok-has-count,
ytd-watch-metadata dislike-button-view-model button.ryd-grok-has-count{
  display:inline-flex !important;
  align-items:center !important;
  justify-content:center !important;
  width:auto !important;
  min-width:0 !important;
  max-width:none !important;
  overflow:visible !important;
  box-sizing:border-box !important;
}
ytd-watch-metadata #${LIKE_COUNT_ID},
ytd-watch-metadata #${DISLIKE_COUNT_ID}{
  display:inline-block !important;
  position:relative !important;
  z-index:1 !important;
  font-size:14px !important;
  line-height:20px !important;
  font-weight:500 !important;
  color:inherit !important;
  white-space:nowrap !important;
  pointer-events:none !important;
  margin:0 0 0 6px !important;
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

    function isVisible(el) {
        if (!el || !el.isConnected) return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 1 && rect.height > 1;
    }

    function findActionBar() {
        const mobile =
            document.querySelector(".ytCompactifyVideoActionBarViewModelActionButtons") ||
            document.querySelector(".slim-video-action-bar-actions");
        if (mobile && isVisible(mobile)) return mobile;

        const desktopBars = [...document.querySelectorAll("ytd-watch-metadata #top-level-buttons-computed")];
        return desktopBars.find(isVisible) || desktopBars[0] || mobile || null;
    }

    function findVisibleHost(selector, bar = findActionBar()) {
        if (bar) {
            const scoped = [...bar.querySelectorAll(selector)].find(isVisible);
            if (scoped) return scoped;
        }
        return [...document.querySelectorAll(selector)].find(isVisible) || null;
    }

    function findLikeHost(bar = findActionBar()) {
        return findVisibleHost("like-button-view-model", bar);
    }

    function findDislikeHost(bar = findActionBar()) {
        return findVisibleHost("dislike-button-view-model", bar);
    }

    function hideNativeCount(button) {
        const native = button.querySelector(".ytSpecButtonShapeNextButtonTextContent");
        if (!native) return;
        if (native.textContent.trim() && !native.classList.contains(NATIVE_COUNT_HIDDEN)) {
            native.classList.add(NATIVE_COUNT_HIDDEN);
        }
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
            // Place after the icon, before native label / touch-feedback.
            const native = button.querySelector(".ytSpecButtonShapeNextButtonTextContent");
            const touch = button.querySelector("yt-touch-feedback-shape");
            if (native) button.insertBefore(span, native);
            else if (touch) button.insertBefore(span, touch);
            else button.append(span);
        }

        hideNativeCount(button);
        if (!button.classList.contains("ryd-grok-has-count")) button.classList.add("ryd-grok-has-count");
        if (button.classList.contains("ytSpecButtonShapeNextIconButton")) {
            button.classList.remove("ytSpecButtonShapeNextIconButton");
        }
        if (!button.classList.contains("ytSpecButtonShapeNextIconLeading")) {
            button.classList.add("ytSpecButtonShapeNextIconLeading");
        }
        return span;
    }

    function setCount(host, id, value) {
        const span = ensureCountSpan(host, id);
        if (!span) return false;
        const text = formatCount(value);
        if (span.textContent !== text) span.textContent = text;
        return true;
    }

    function countsAreLive() {
        const like = document.getElementById(LIKE_COUNT_ID);
        const dislike = document.getElementById(DISLIKE_COUNT_ID);
        return Boolean(like?.textContent && dislike?.textContent && isVisible(like) && isVisible(dislike));
    }

    function parseVotes(data) {
        return {
            likes: Number(data.likes) || 0,
            dislikes: Number(data.dislikes) || 0,
        };
    }

    function requestWithGm(url) {
        const modern = typeof GM !== "undefined" && typeof GM.xmlHttpRequest === "function"
            ? GM.xmlHttpRequest.bind(GM)
            : null;
        const legacy = typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest : null;
        const request = modern || legacy;
        if (!request) return null;

        return new Promise((resolve, reject) => {
            let settled = false;
            const finish = (fn, value) => {
                if (settled) return;
                settled = true;
                fn(value);
            };
            const handleResponse = (res) => {
                const status = Number(res?.status) || 0;
                if (status < 200 || status >= 300) {
                    finish(reject, new Error(`RYD HTTP ${status}`));
                    return;
                }
                try {
                    const raw = res.responseText || res.response;
                    finish(resolve, typeof raw === "string" ? JSON.parse(raw) : raw);
                } catch (err) {
                    finish(reject, err);
                }
            };

            try {
                const pending = request({
                    method: "GET",
                    url,
                    timeout: 15000,
                    headers: { Accept: "application/json" },
                    onload: handleResponse,
                    onerror: () => finish(reject, new Error("RYD network")),
                    ontimeout: () => finish(reject, new Error("RYD timeout")),
                });
                if (pending && typeof pending.then === "function") {
                    pending.then(handleResponse, (err) => finish(reject, err));
                }
            } catch (err) {
                finish(reject, err);
            }
        });
    }

    async function requestVotes(videoId) {
        const url = API + encodeURIComponent(videoId);
        const gmPromise = requestWithGm(url);
        if (gmPromise) {
            try {
                return await gmPromise;
            } catch (_) {
                // Safari Userscripts can fail GM first; page fetch is the fallback.
            }
        }
        const response = await fetch(url, {
            credentials: "omit",
            cache: "no-store",
        });
        if (!response.ok) throw new Error(`RYD HTTP ${response.status}`);
        return response.json();
    }

    async function fetchVotes(videoId) {
        if (cache.has(videoId)) return cache.get(videoId);
        if (inFlight?.videoId === videoId) return inFlight.promise;

        const promise = requestVotes(videoId)
            .then((data) => {
                const votes = parseVotes(data);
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
        document.getElementById("ryd-grok-proximity-spacer")?.remove();

        const likeHost = findLikeHost();
        const dislikeHost = findDislikeHost();
        if (!likeHost && !dislikeHost) return;

        if (videoId !== lastVideoId) {
            lastVideoId = videoId;
        }

        try {
            const votes = await fetchVotes(videoId);
            if (getVideoId() !== videoId) return;
            // YouTube can replace the buttons while the API request is in flight.
            setCount(findLikeHost(), LIKE_COUNT_ID, votes.likes);
            setCount(findDislikeHost(), DISLIKE_COUNT_ID, votes.dislikes);
        } catch (_) {
            // Keep UI intact if API is unreachable.
        }
    }

    // Player ticks must not wake this script. Only the metadata block and
    // top-level page swaps (SPA navigation) do.
    let debounceTimer = 0;
    let watchRoot = null;

    function schedule() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            debounceTimer = 0;
            render().catch(() => {});
        }, 300);
    }

    const metaObserver = new MutationObserver(schedule);

    function bindWatchRoot() {
        const root = document.querySelector("ytm-slim-video-metadata-section-renderer, ytd-watch-metadata");
        if (root === watchRoot && root?.isConnected) return;
        metaObserver.disconnect();
        watchRoot = root && root.isConnected ? root : null;
        if (watchRoot) metaObserver.observe(watchRoot, { childList: true, subtree: true });
    }

    const pageObserver = new MutationObserver(() => {
        bindWatchRoot();
        schedule();
    });

    function observePage() {
        if (!document.body) return;
        pageObserver.observe(document.body, { childList: true });
    }

    document.addEventListener("yt-navigate-finish", schedule, true);
    document.addEventListener("yt-page-data-updated", schedule, true);

    if (document.body) observePage();
    else document.addEventListener("DOMContentLoaded", observePage, { once: true });

    bindWatchRoot();
    schedule();

    setInterval(() => {
        const videoId = getVideoId();
        if (!videoId) return;
        bindWatchRoot();
        if (countsAreLive() && videoId === lastVideoId) return;
        render().catch(() => {});
    }, 5000);
})();
