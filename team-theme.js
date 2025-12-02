/* ============================================================
   TEAM STORE THEME ENGINE — LOGO SWAP
   Reads logo URLs from CSS variables defined per page:
   --team-header-logo : url("...")
   --team-footer-logo : url("...")
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  /**
   * Helper: read a CSS variable from :root and strip url("...")
   */
  function getUrlFromCssVar(varName) {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim();

    if (!raw) return null;

    // Handles url("..."), url('...') or just plain URL
    return raw
      .replace(/^url\(\s*['"]?/, "")
      .replace(/['"]?\s*\)$/, "");
  }

  const headerLogoUrl = getUrlFromCssVar("--team-header-logo");
  const footerLogoUrl = getUrlFromCssVar("--team-footer-logo");

  /* -----------------------------------------
     HEADER LOGO
     ----------------------------------------- */
  if (headerLogoUrl) {
    const headerImgs = document.querySelectorAll("header.header img");
    headerImgs.forEach((img) => {
      img.src = headerLogoUrl;
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
      img.style.maxHeight = "40px";
      img.style.width = "auto";
      img.style.height = "auto";
    });
  }

  /* -----------------------------------------
     FOOTER LOGO (teamstore-logo)
     ----------------------------------------- */
  if (footerLogoUrl) {
    const footerImgs = document.querySelectorAll(".teamstore-logo");
    footerImgs.forEach((img) => {
      img.src = footerLogoUrl;
      img.removeAttribute("srcset");
      img.removeAttribute("data-src");
    });
  }
});