import { useEffect, useState } from "react";

export default function useTheme() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme(theme === "light" ? "dark" : "light");

  return { theme, toggleTheme };
}


// import { useEffect, useState } from "react";

// export default function useTheme() {

//   // 🔹 detect system theme
//   const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") || (prefersDark ? "dark" : "light")
//   );

//   // 🔹 apply & save theme
//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   // 🔹 toggle
//   const toggleTheme = () =>
//     setTheme(theme === "light" ? "dark" : "light");

//   return { theme, toggleTheme };
// }
