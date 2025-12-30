import { ref, onMounted, watch } from "vue";

export function useTheme() {
  const theme = ref("light");
  const THEME_KEY = "app-theme";

  // Initialize theme from localStorage or system preference
  const initTheme = () => {
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme) {
      theme.value = savedTheme;
    } else {
      // Check system preference
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      theme.value = prefersDark ? "dark" : "light";
    }

    applyTheme(theme.value);
  };

  // Apply theme to document
  const applyTheme = (newTheme) => {
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  // Toggle between light and dark
  const toggleTheme = () => {
    theme.value = theme.value === "light" ? "dark" : "light";
  };

  // Set specific theme
  const setTheme = (newTheme) => {
    theme.value = newTheme;
  };

  // Watch for theme changes and persist
  watch(theme, (newTheme) => {
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
  });

  // Listen for system theme changes
  onMounted(() => {
    initTheme();

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        theme.value = e.matches ? "dark" : "light";
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    // Cleanup
    return () => mediaQuery.removeEventListener("change", handleChange);
  });

  return {
    theme,
    toggleTheme,
    setTheme,
    isDark: () => theme.value === "dark",
    isLight: () => theme.value === "light",
  };
}
