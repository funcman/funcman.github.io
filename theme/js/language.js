(() => {
  const menu = document.querySelector(".sidebar-languages");
  if (!menu) return;

  const key = "blog-language";
  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem(key);
  } catch {
    // The language links still work when storage is unavailable.
  }

  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-language]");
    if (!link) return;
    try {
      localStorage.setItem(key, link.dataset.language);
    } catch {
      // Continue following the link.
    }
  });

  if (!menu.hasAttribute("data-language-entry")) return;

  const browserLanguage = navigator.language || "";
  const [language, ...subtags] = browserLanguage.toLowerCase().split("-");
  let preferred = "en";
  if (language === "zh") {
    const traditional = subtags.includes("hant") ||
      (!subtags.includes("hans") && ["tw", "hk", "mo"].some((region) => subtags.includes(region)));
    preferred = traditional ? "zh-Hant" : "zh-CN";
  }
  if (["zh-CN", "zh-Hant", "en"].includes(savedLanguage)) preferred = savedLanguage;
  if (preferred !== "zh-CN") {
    const target = new URL(menu.querySelector(`a[data-language="${preferred}"]`).href);
    target.search = window.location.search;
    target.hash = window.location.hash;
    window.location.replace(target.href);
  }
})();
