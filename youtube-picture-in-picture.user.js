// ==UserScript==
// @name        YouTube Picture-in-Picture (Grok)
// @description Add a Picture-in-Picture button next to Like/Share on YouTube (supports Compactify mobile action bar)
// @author      dinoosauro, WhisperSign
// @license     MIT
// @match       *://*.youtube.com/*
// @version     1.1.1
// @namespace   https://github.com/WhisperSign/elemity
// @homepageURL https://github.com/WhisperSign/elemity
// @downloadURL https://raw.githubusercontent.com/WhisperSign/elemity/main/youtube-picture-in-picture.user.js
// @updateURL   https://raw.githubusercontent.com/WhisperSign/elemity/main/youtube-picture-in-picture.user.js
// @run-at      document-idle
// ==/UserScript==

(() => {
    "use strict";

    const BUTTON_ID = "yt-pip-userscript-btn";
    const PIP_PATH =
        "M2 6.25C2 4.45507 3.45507 3 5.25 3H18.75C20.5449 3 22 4.45507 22 6.25V12H20.5V6.25C20.5 5.2835 19.7165 4.5 18.75 4.5H5.25C4.2835 4.5 3.5 5.2835 3.5 6.25V15.75C3.5 16.7165 4.2835 17.5 5.25 17.5H11V19H5.25C3.45507 19 2 17.5449 2 15.75V6.25ZM14 13C12.8954 13 12 13.8954 12 15V20C12 21.1046 12.8954 22 14 22H21C22.1046 22 23 21.1046 23 20V15C23 13.8954 22.1046 13 21 13H14Z";

    const ACTION_BAR_SELECTORS = [
        // New mobile Compactify action bar (2026)
        ".ytCompactifyVideoActionBarViewModelActionButtons",
        // Legacy mobile slim action bar
        ".slim-video-action-bar-actions",
        // Desktop watch page
        "ytd-watch-metadata #top-level-buttons-computed",
        "ytd-watch-metadata ytd-menu-renderer #top-level-buttons-computed",
    ];

    function findActionBar() {
        for (const selector of ACTION_BAR_SELECTORS) {
            const el = document.querySelector(selector);
            if (el) return el;
        }

        // Layout-independent fallback: parent of the like button.
        const like = document.querySelector(
            "yt-compactify-video-action-bar-view-model like-button-view-model, " +
                ".slim-video-action-bar-actions like-button-view-model, " +
                "#top-level-buttons-computed like-button-view-model, " +
                "like-button-view-model"
        );
        return like?.parentElement ?? null;
    }

    function findShareTemplate(bar) {
        const buttons = Array.from(
            bar.querySelectorAll(":scope > button-view-model, :scope > yt-button-view-model")
        );
        // Prefer Share; otherwise any non-like/dislike sibling button.
        const byLabel = buttons.find((el) => {
            const label = el.querySelector("button")?.getAttribute("aria-label") || "";
            return /share|поделиться|teilen|compartir|partager|共有|공유/i.test(label);
        });
        if (byLabel) return byLabel;

        return (
            buttons.find((el) => !el.closest("like-button-view-model, dislike-button-view-model")) ||
            buttons[0] ||
            null
        );
    }

    function buildPipIcon() {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        for (const [key, val] of [
            ["enable-background", "new 0 0 24 24"],
            ["height", "24"],
            ["viewBox", "0 0 24 24"],
            ["width", "24"],
            ["focusable", "false"],
            ["aria-hidden", "true"],
            ["style", "pointer-events: none; display: inherit; width: 100%; height: 100%;"],
        ]) {
            svg.setAttribute(key, val);
        }
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", PIP_PATH);
        svg.append(path);
        return svg;
    }

    function applyPipChrome(root) {
        root.id = BUTTON_ID;
        root.setAttribute("data-yt-pip", "1");
        root.classList.add("ytCompactifyVideoActionBarViewModelActionButton");
        root.classList.add("slim_video_action_bar_renderer_button");

        // Drop cloned share/command metadata so YouTube does not treat this as Share.
        for (const el of [root, ...root.querySelectorAll("*")]) {
            for (const attr of Array.from(el.attributes || [])) {
                const name = attr.name;
                if (
                    name.startsWith("data-") ||
                    name === "jsname" ||
                    name === "jslog" ||
                    name === "jsaction"
                ) {
                    el.removeAttribute(name);
                }
            }
        }
        root.setAttribute("data-yt-pip", "1");

        const button = root.querySelector("button");
        if (button) {
            button.setAttribute("aria-label", "Picture-in-Picture");
            button.setAttribute("title", "Picture-in-Picture");
            button.type = "button";
            button.removeAttribute("aria-pressed");
            button.removeAttribute("aria-haspopup");
            button.removeAttribute("disabled");
            button.setAttribute("aria-disabled", "false");
        }

        const text = root.querySelector(
            ".ytSpecButtonShapeNextButtonTextContent, [class*='ButtonTextContent'], [class*='button-text-content']"
        );
        if (text) text.textContent = "PiP";

        const oldSvg = root.querySelector("svg");
        if (oldSvg) oldSvg.replaceWith(buildPipIcon());
    }

    function togglePictureInPicture(event) {
        event?.preventDefault?.();
        event?.stopPropagation?.();

        const video = document.querySelector("ytd-player video, ytm-player video, video.html5-main-video, video");
        if (!video) return;

        if (document.pictureInPictureElement) {
            document.exitPictureInPicture().catch(() => {});
            return;
        }

        // Some mobile players need a play gesture context; ignore if unsupported.
        if (!document.pictureInPictureEnabled || typeof video.requestPictureInPicture !== "function") {
            return;
        }

        video.requestPictureInPicture().catch(() => {});
    }

    function buildFallbackButton(isDesktop) {
        const main = document.createElement(isDesktop ? "yt-button-view-model" : "button-view-model");
        main.classList.add(
            isDesktop ? "ytd-menu-renderer" : "ytSpecButtonViewModelHost",
            "ytCompactifyVideoActionBarViewModelActionButton",
            "slim_video_action_bar_renderer_button"
        );
        main.id = BUTTON_ID;
        main.setAttribute("data-yt-pip", "1");

        const btnView = document.createElement(isDesktop ? "button-view-model" : "button-view-model");
        if (isDesktop) {
            btnView.classList.add("ytSpecButtonViewModelHost", "style-scope", "ytd-menu-renderer");
        } else {
            btnView.classList.add("ytSpecButtonViewModelHost");
        }

        const btn = document.createElement("button");
        // Support both camelCase host classes and classic BEM classes.
        btn.className = [
            "ytSpecButtonShapeNextHost",
            "ytSpecButtonShapeNextTonal",
            "ytSpecButtonShapeNextMono",
            "ytSpecButtonShapeNextSizeM",
            "ytSpecButtonShapeNextIconButton",
            "ytSpecButtonShapeNextEnableBackdropFilterExperiment",
            "yt-spec-button-shape-next",
            "yt-spec-button-shape-next--tonal",
            "yt-spec-button-shape-next--mono",
            "yt-spec-button-shape-next--size-m",
            "yt-spec-button-shape-next--icon-button",
            "yt-spec-button-shape-next--enable-backdrop-filter-experiment",
        ].join(" ");
        btn.setAttribute("aria-label", "Picture-in-Picture");
        btn.setAttribute("title", "Picture-in-Picture");
        btn.setAttribute("aria-disabled", "false");

        const iconContainer = document.createElement("div");
        iconContainer.className = "ytSpecButtonShapeNextIcon yt-spec-button-shape-next__icon";
        iconContainer.setAttribute("aria-hidden", "true");

        const c3Icon = document.createElement("c3-icon");
        c3Icon.style.width = "24px";
        c3Icon.style.height = "24px";

        const shapeSpan = document.createElement("span");
        shapeSpan.className = "yt-icon-shape ytSpecIconShapeHost";

        const shapeDiv = document.createElement("div");
        shapeDiv.style.cssText = "width: 100%; height: 100%; display: block; fill: currentcolor;";
        shapeDiv.append(buildPipIcon());
        shapeSpan.append(shapeDiv);
        c3Icon.append(shapeSpan);
        iconContainer.append(c3Icon);

        const touch = document.createElement("yt-touch-feedback-shape");
        touch.style.borderRadius = "inherit";
        touch.className =
            "ytSpecTouchFeedbackShapeHost ytSpecTouchFeedbackShapeTouchResponse yt-spec-touch-feedback-shape yt-spec-touch-feedback-shape--touch-response";

        btn.append(iconContainer, touch);
        btnView.append(btn);
        main.append(btnView);
        main.addEventListener("click", togglePictureInPicture, true);
        return main;
    }

    function ensureButton() {
        if (location.pathname.startsWith("/shorts")) return;

        const existing = document.getElementById(BUTTON_ID);
        const bar = findActionBar();
        if (!bar) return;

        if (existing && bar.contains(existing)) return;
        if (existing) existing.remove();

        const isDesktop = Boolean(bar.closest("ytd-watch-metadata, ytd-menu-renderer"));
        const template = findShareTemplate(bar);
        let pip;

        if (template) {
            pip = template.cloneNode(true);
            applyPipChrome(pip);
            pip.addEventListener("click", togglePictureInPicture, true);
            // Neutralize cloned share handlers that may still fire.
            const inner = pip.querySelector("button");
            if (inner) {
                inner.addEventListener("click", togglePictureInPicture, true);
            }
        } else {
            pip = buildFallbackButton(isDesktop);
        }

        const overflow = bar.querySelector(
            ":scope > yt-overflow-menu-button-view-model, :scope > yt-button-view-model:has(button[aria-haspopup])"
        );
        const share = findShareTemplate(bar);

        if (overflow) {
            // Compactify: Like Dislike Share [PiP] ⋮
            bar.insertBefore(pip, overflow);
        } else if (share && share.parentElement === bar) {
            // Legacy slim: keep PiP next to Share instead of after Save/Report.
            share.after(pip);
        } else {
            bar.append(pip);
        }

        // Help YouTube recalculate overflow/scroll on older slim bars.
        setTimeout(() => window.dispatchEvent(new Event("resize")), 50);
    }

    const observer = new MutationObserver(() => ensureButton());
    observer.observe(document.documentElement, { childList: true, subtree: true });

    document.addEventListener("yt-navigate-finish", ensureButton, true);
    document.addEventListener("yt-page-data-updated", ensureButton, true);

    ensureButton();
    setInterval(ensureButton, 1500);
})();
