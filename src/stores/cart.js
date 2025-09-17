import { ref } from "vue"
import { defineStore } from "pinia"
import { useToast } from "@/composables/useToast"

export const useCartStore = defineStore('cart', () =>{
    
    // state
    const count = ref(0);
    const toast = useToast()

    // action
    function increment() {
        count.value ++
        toastSuccess()
    }

    function decrement() {
        count.value -- 
    }

    function toastSuccess() {
      toast.show("Item added to cart successfully!", "success")
    }

    function toastError() {
      toast.show("Something went wrong!", "error")
    }

    return {
        count,
        increment,
        toastSuccess,
    }
  })