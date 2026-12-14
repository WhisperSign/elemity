// ==UserScript==
// @name        YouTube Picture-in-Picture (Grok)
// @description Like / Dislike / PiP / ⋮ on YouTube; moves Share into the overflow menu
// @author      dinoosauro, WhisperSign
// @license     MIT
// @match       *://*.youtube.com/*
// @version     1.3.5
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
    const SHARE_HIDE_CLASS = "yt-pip-hide-share";
    const SHARE_MENU_ID = "yt-pip-share-menu-item";
    const PIP_PATH =
        "M2 6.25C2 4.45507 3.45507 3 5.25 3H18.75C20.5449 3 22 4.45507 22 6.25V12H20.5V6.25C20.5 5.2835 19.7165 4.5 18.75 4.5H5.25C4.2835 4.5 3.5 5.2835 3.5 6.25V15.75C3.5 16.7165 4.2835 17.5 5.25 17.5H11V19H5.25C3.45507 19 2 17.5449 2 15.75V6.25ZM14 13C12.8954 13 12 13.8954 12 15V20C12 21.1046 12.8954 22 14 22H21C22.1046 22 23 21.1046 23 20V15C23 13.8954 22.1046 13 21 13H14Z";
    const SHARE_PATH =
        "M15 5.63 20.66 12 15 18.37V14h-1c-3.96 0-7.14 1-9.75 3.09 1.84-4.07 5.11-6.4 9.89-7.1l.86-.13V5.63M14 3v6C6.22 10.13 3.11 15.33 2 21c2.78-3.97 6.44-6 12-6v6l8-9-8-9z";

    function ensureStyles() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
/* Keep Compactify Like row visible instead of display:none / opacity:0 */
.ytCompactifyVideoActionBarViewModelActionButtons{
  overflow-x:auto !important;
  overflow-y:hidden !important;
  min-width:0 !important;
  column-gap:0 !important;
  padding-inline-end:4px !important;
  scrollbar-width:none;
}
.ytCompactifyVideoActionBarViewModelActionButtons::-webkit-scrollbar{display:none}
.ytCompactifyVideoActionBarViewModelActionButton{
  min-width:36px !important;
  margin-inline-start:0 !important;
}
like-button-view-model.ytCompactifyVideoActionBarViewModelActionButton,
dislike-button-view-model.ytCompactifyVideoActionBarViewModelActionButton{
  min-width:auto !important;
  width:auto !important;
  overflow:visible !important;
  flex:0 0 auto !important;
}
yt-overflow-menu-button-view-model.ytCompactifyVideoActionBarViewModelActionButton,
#${BUTTON_ID}{
  margin-inline-start:-2px !important;
}
.ytCompactifyVideoActionBarViewModelHidden{
  display:flex !important;
}
.ytCompactifyVideoActionBarViewModelUnmeasured{
  opacity:1 !important;
  pointer-events:auto !important;
}

/* Move Share off the main row (into ⋮ menu via JS) */
.${SHARE_HIDE_CLASS},
.${SHARE_HIDE_CLASS}.ytCompactifyVideoActionBarViewModelHidden{
  display:none !important;
}

#${BUTTON_ID}{
  display:inline-flex !important;
  align-items:center;
  justify-content:center;
  flex:0 0 auto;
  box-sizing:border-box;
  width:36px;
  height:36px;
  margin-block:0;
  margin-inline-end:0;
  padding:0;
  border:0;
  border-radius:18px;
  background:rgba(255,255,255,.1);
  color:inherit;
  cursor:pointer;
  -webkit-tap-highlight-color:transparent;
}
#${BUTTON_ID}:active{opacity:.75}
#${BUTTON_ID} svg{width:22px;height:22px;display:block;fill:currentColor;pointer-events:none}
html:not([dark]) #${BUTTON_ID}{background:rgba(0,0,0,.05)}
ytd-watch-metadata #${BUTTON_ID}{
  width:auto;
  min-width:36px;
  height:36px;
  padding:0 12px;
  background:var(--yt-spec-badge-chip-background, rgba(0,0,0,.05));
}

#${SHARE_MENU_ID}{
  display:block;
  width:100%;
  flex:0 0 auto;
}
/* YouTube sizes the sheet for two rows (96px). A third row must be allowed to show. */
bottom-sheet-layout:has(#${SHARE_MENU_ID}) .ytSpecBottomSheetLayoutContentWrapper,
bottom-sheet-layout:has(#${SHARE_MENU_ID}) .ytSpecBottomSheetLayoutBottomSheetContent,
bottom-sheet-layout:has(#${SHARE_MENU_ID}) .ytSpecBottomSheetLayoutHost,
bottom-sheet-layout:has(#${SHARE_MENU_ID}) .ytSpecBottomSheetLayoutContainer{
  max-height:none !important;
  height:auto !important;
  overflow:visible !important;
}
#${SHARE_MENU_ID} .yt-pip-share-row{
  display:flex;
  align-items:center;
  gap:16px;
  width:100%;
  min-height:48px;
  padding:0 16px;
  box-sizing:border-box;
  border:0;
  background:transparent;
  color:inherit;
  font: inherit;
  text-align:left;
  cursor:pointer;
}
#${SHARE_MENU_ID} .yt-pip-share-row:active{opacity:.7}
#${SHARE_MENU_ID} svg{width:24px;height:24px;flex:0 0 auto;fill:currentColor}
#${SHARE_MENU_ID} .yt-pip-share-label{font-size:1.6rem;line-height:2.2rem}
`;
        (document.head || document.documentElement).appendChild(style);
    }

    function isShareLabel(text) {
        return /share|поделиться|teilen|compartir|partager|共有|공유/i.test(text || "");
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

    function findShareControls(bar) {
        const root = bar || document;
        return Array.from(
            root.querySelectorAll(
                ":scope > button-view-model, :scope > yt-button-view-model, button-view-model, yt-button-view-model"
            )
        ).filter((el) => {
            if (bar && el.parentElement !== bar) return false;
            const label = el.querySelector("button")?.getAttribute("aria-label") || el.getAttribute("aria-label") || "";
            return isShareLabel(label);
        });
    }

    function hideShareOnMainBar(bar) {
        if (!bar) return;
        for (const share of findShareControls(bar)) {
            if (!share.classList.contains(SHARE_HIDE_CLASS)) share.classList.add(SHARE_HIDE_CLASS);
            if (share.getAttribute("data-yt-pip-share-source") !== "1") {
                share.setAttribute("data-yt-pip-share-source", "1");
            }
        }
    }

    function clickNativeShare() {
        const source =
            document.querySelector("[data-yt-pip-share-source] button") ||
            document.querySelector(
                `.${SHARE_HIDE_CLASS} button, .ytCompactifyVideoActionBarViewModelActionButtons button[aria-label*="Поделиться" i], .slim-video-action-bar-actions button[aria-label*="Поделиться" i], #top-level-buttons-computed button[aria-label*="Share" i], #top-level-buttons-computed button[aria-label*="Поделиться" i]`
            );
        source?.click();
    }

    function closeOverflowSheet() {
        const close =
            document.querySelector("bottom-sheet-layout button.close-button") ||
            document.querySelector("yt-web-scrim button") ||
            document.querySelector("button[aria-label='Закрыть']");
        close?.click();
    }

    function buildShareMenuItem() {
        const wrap = document.createElement("div");
        wrap.id = SHARE_MENU_ID;
        wrap.setAttribute("data-yt-pip-share-item", "1");

        const row = document.createElement("button");
        row.type = "button";
        row.className = "yt-pip-share-row";
        row.setAttribute("role", "menuitem");
        row.setAttribute("aria-label", "Поделиться");

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("aria-hidden", "true");
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", SHARE_PATH);
        svg.append(path);

        const label = document.createElement("span");
        label.className = "yt-pip-share-label";
        label.textContent = "Поделиться";

        row.append(svg, label);
        row.addEventListener(
            "click",
            (event) => {
                event.preventDefault();
                event.stopPropagation();
                closeOverflowSheet();
                // Let the sheet start closing before opening share.
                setTimeout(() => clickNativeShare(), 50);
            },
            true
        );

        wrap.append(row);
        return wrap;
    }

    function findOverflowList() {
        return (
            document.querySelector("bottom-sheet-layout yt-list-view-model") ||
            document.querySelector("ytm-menu-popup-renderer #items") ||
            null
        );
    }

    function menuItemLabel(el) {
        return (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    }

    function placeShareAfterSave(list, item) {
        const save = [...list.children].find((el) => /^(сохранить|save)$/i.test(menuItemLabel(el)));
        if (save) {
            if (save.nextElementSibling !== item) save.after(item);
            return;
        }
        const report = [...list.children].find((el) => /пожаловаться|report/i.test(menuItemLabel(el)));
        if (report) {
            if (report.previousElementSibling !== item) report.before(item);
            return;
        }
        if (item.parentElement !== list) list.append(item);
    }

    function ensureShareInOverflowMenu() {
        const list = findOverflowList();
        if (!list) return false;

        const labels = [...list.children].map(menuItemLabel).join("\n");
        if (!/сохранить|save|пожаловаться|report/i.test(labels)) return false;

        let item = document.getElementById(SHARE_MENU_ID);
        if (!item) item = buildShareMenuItem();
        placeShareAfterSave(list, item);
        expandOverflowSheet(list);
        return true;
    }

    function expandOverflowSheet(list) {
        const nodes = [
            list.closest(".ytSpecBottomSheetLayoutContentWrapper"),
            list.closest(".ytSpecBottomSheetLayoutBottomSheetContent"),
            list.closest(".ytSpecBottomSheetLayoutHost"),
            list.closest(".ytSpecBottomSheetLayoutContainer"),
        ];
        for (const node of nodes) {
            if (!node) continue;
            node.style.setProperty("max-height", "none", "important");
            node.style.setProperty("height", "auto", "important");
            node.style.setProperty("overflow", "visible", "important");
        }
    }

    // The overflow sheet is outside the metadata block, so the metadata
    // observer never sees it. Arm a short watcher only after the ⋮ tap.
    let sheetObserver = null;
    let sheetWatchTimer = 0;

    function stopSheetWatch() {
        sheetObserver?.disconnect();
        sheetObserver = null;
        clearTimeout(sheetWatchTimer);
        sheetWatchTimer = 0;
    }

    function watchOverflowSheet() {
        const sheet = document.querySelector("bottom-sheet-layout, ytm-menu-popup-renderer");
        if (!sheet) return;
        if (!sheetObserver) {
            sheetObserver = new MutationObserver(() => {
                ensureShareInOverflowMenu();
            });
        }
        sheetObserver.disconnect();
        sheetObserver.observe(sheet, { childList: true, subtree: true });
        ensureShareInOverflowMenu();
        clearTimeout(sheetWatchTimer);
        sheetWatchTimer = setTimeout(() => {
            if (!document.querySelector("bottom-sheet-layout, ytm-menu-popup-renderer")) stopSheetWatch();
            else sheetObserver?.disconnect();
        }, 2500);
    }

    document.addEventListener(
        "click",
        (event) => {
            const hit = event.target?.closest?.(
                "yt-overflow-menu-button-view-model, button[aria-label='Другие действия'], button[aria-label*='More actions' i]"
            );
            if (!hit || !location.pathname.includes("/watch")) return;
            setTimeout(watchOverflowSheet, 40);
            setTimeout(watchOverflowSheet, 180);
            setTimeout(watchOverflowSheet, 450);
        },
        true
    );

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
        // Desired visible order: Like, Dislike, PiP, ⋮
        const overflow = bar.querySelector(":scope > yt-overflow-menu-button-view-model");
        if (overflow) {
            bar.insertBefore(btn, overflow);
            return;
        }

        const dislike = bar.querySelector(":scope > dislike-button-view-model");
        if (dislike) {
            dislike.after(btn);
            return;
        }

        const like = bar.querySelector(":scope > like-button-view-model");
        if (like) {
            like.after(btn);
            return;
        }

        bar.append(btn);
    }

    function ensureButton() {
        if (!location.pathname.includes("/watch")) return;
        ensureStyles();

        const existing = document.getElementById(BUTTON_ID);
        const actionBar = findActionBar();
        hideShareOnMainBar(actionBar);
        ensureShareInOverflowMenu();

        const actionBarUsable = isUsable(actionBar);
        const mount = actionBarUsable ? actionBar : findSubscribeMount();
        if (!mount) return;

        if (existing && mount.contains(existing) && isUsable(existing)) {
            // Keep PiP immediately before ⋮ even if YouTube reorders.
            if (actionBarUsable) {
                const overflow = actionBar.querySelector(":scope > yt-overflow-menu-button-view-model");
                if (overflow && existing.nextElementSibling !== overflow) {
                    actionBar.insertBefore(existing, overflow);
                }
            }
            return;
        }
        if (existing) existing.remove();

        const btn = buildPipButton();
        if (actionBarUsable) {
            placeInActionBar(btn, actionBar);
        } else {
            mount.append(btn);
        }
    }

    // The player rewrites its DOM every frame. Watching the whole document
    // (or rAF-flushing on each of those mutations) pegs the CPU and heats the phone.
    let debounceTimer = 0;
    let watchRoot = null;

    function scheduleEnsure() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            debounceTimer = 0;
            try {
                ensureButton();
            } catch (_) {
                // Never let userscript errors break YouTube UI.
            }
        }, 300);
    }

    function watchRootSelector() {
        return document.querySelector("ytm-slim-video-metadata-section-renderer, ytd-watch-metadata");
    }

    const metaObserver = new MutationObserver(scheduleEnsure);

    function bindWatchRoot() {
        const root = watchRootSelector();
        if (root === watchRoot && root?.isConnected) return;
        metaObserver.disconnect();
        watchRoot = root && root.isConnected ? root : null;
        if (watchRoot) metaObserver.observe(watchRoot, { childList: true, subtree: true });
    }

    const pageObserver = new MutationObserver(() => {
        bindWatchRoot();
        scheduleEnsure();
    });

    function observePage() {
        if (!document.body) return;
        pageObserver.observe(document.body, { childList: true });
    }

    document.addEventListener("yt-navigate-finish", scheduleEnsure, true);
    document.addEventListener("yt-page-data-updated", scheduleEnsure, true);

    if (document.body) observePage();
    else document.addEventListener("DOMContentLoaded", observePage, { once: true });

    bindWatchRoot();
    scheduleEnsure();

    // Rare safety net if the metadata node is swapped without a body-level mutation.
    setInterval(() => {
        if (!location.pathname.includes("/watch")) return;
        bindWatchRoot();
        const bar = findActionBar();
        const pip = document.getElementById(BUTTON_ID);
        const shareHidden = !bar || bar.querySelector(`.${SHARE_HIDE_CLASS}, [data-yt-pip-share-source]`);
        if (pip && bar && bar.contains(pip) && shareHidden) return;
        ensureButton();
    }, 5000);
})();
