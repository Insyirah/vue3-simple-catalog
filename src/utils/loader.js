export default {
    show() {
      const loader = document.getElementById("app-loading");
      if (loader) loader.style.display = "flex";
    },
    hide() {
      const loader = document.getElementById("app-loading");
      if (loader) loader.style.display = "none";
    }
};