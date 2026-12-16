// app/plugins/login-welcome.client.js
import { toast } from "vue3-toastify";

export default defineNuxtPlugin(() => {
  onNuxtReady(() => {
    const message = sessionStorage.getItem("login-welcome");
    if (!message) return;

    // با رفرش دوباره نمایش داده نشود.
    sessionStorage.removeItem("login-welcome");

    toast.success(message, {
      autoClose: 10_000,
      pauseOnFocusLoss: true,
      pauseOnHover: true,
    });
  });
});
