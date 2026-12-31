// Applied before first paint on the pre-rendered pages. Light unless the reader chose dark.
try { document.documentElement.dataset.theme = localStorage.getItem("ethyne-theme") === "dark" ? "dark" : "light"; }
catch { document.documentElement.dataset.theme = "light"; }
