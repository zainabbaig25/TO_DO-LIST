function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  toast.className = `toast ${type} show`;
  toast.textContent = message;
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 2500);
}
