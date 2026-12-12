(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const status = document.getElementById("theme-status");

  if (!toggle || !status) {
    console.error("Theme toggle initialization failed: required page elements are missing.");
    return;
  }

  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
  const updateToggle = () => {
    toggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  };

  const followSystemPreference = (event) => {
    if (root.dataset.themePreference !== "system") {
      return;
    }

    root.dataset.theme = event.matches ? "dark" : "light";
    updateToggle();
  };

  if (typeof systemPreference.addEventListener === "function") {
    systemPreference.addEventListener("change", followSystemPreference);
  } else {
    systemPreference.addListener(followSystemPreference);
  }

  if (root.dataset.themeStorageError === "true") {
    status.textContent = "Theme preference storage is unavailable; the page is following your system setting.";
  }

  toggle.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    root.dataset.themePreference = "user";
    updateToggle();
    status.textContent = "";

    try {
      window.localStorage.setItem("mrandi-theme", theme);
    } catch (error) {
      console.error("Could not save the theme preference; the change applies only until you leave this page.", error);
      status.textContent = "Theme changed, but your preference could not be saved.";
    }
  });

  updateToggle();
})();
