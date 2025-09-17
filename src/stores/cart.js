import { ref } from "vue"
import { defineStore } from "pinia"


export const useCartStore = defineStore('cart', () =>{
   
    
    // state
    const count = ref(0);


    // action
    function increment() {
        count.value ++
    }

    function decrement() {
        count.value -- 
    }

    return {
        count,
        increment,
        decrement 
    }
  })