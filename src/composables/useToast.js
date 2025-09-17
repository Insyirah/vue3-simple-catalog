import { ref } from "vue"

// Reactive array to hold all toasts
export const toasts = ref([])

// Composable function to trigger toasts
export function useToast() {
  /**
   * Show a new toast
   * @param {string} message - The message text
   * @param {string} type - Type of toast: "success", "error", "info"
   * @param {number} duration - Duration in milliseconds
   */
  function show(message, type = "success", duration = 3000) {
    const id = Date.now() // unique ID
    toasts.value.push({ id, message, type, duration })

    // Automatically remove the toast after duration
    setTimeout(() => {
      toasts.value = toasts.value.filter(toast => toast.id !== id)
    }, duration)
  }

  return { show }
}
