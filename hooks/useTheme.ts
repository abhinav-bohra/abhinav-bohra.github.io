export function useTheme() {
  // The inline script in app/layout.tsx sets the initial `dark` class before
  // first paint, so the class on <html> is the source of truth.
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  };

  return { toggleTheme };
}
