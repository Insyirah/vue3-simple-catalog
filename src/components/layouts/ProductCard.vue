<template>
   <div class="bg-white hover:shadow-md transition">
          <img class="w-full h-40 object-cover mb-4"
            :src="product.image"
          />
          <div class="p-4">
            <h2 class="text-lg font-semibold line-clamp-1">{{product.title}}</h2>
            <p class="text-gray-600 text-sm mb-2 line-clamp-2">{{ product.description }}</p>

            <div class="flex items-center justify-between">
              <span class="text-primary font-bold">RM{{ product.price }}</span>
              <button @click="cartStore.increment" class="bg-secondary-default text-white px-1.5 py-1 rounded text-sm hover:bg-green-500" >+<i class="fa fa-shopping-cart" aria-hidden="true"></i></button>
            </div>
          </div>
    </div>

    <!-- Toast container -->
    <ToastContainer />
</template>
<script>
import ToastContainer from "@/components/commons/ToastContainer.vue"
import {useCartStore} from '@/stores/cart'

export default{
  components:{
    ToastContainer
  },
  props:{
    product:{
        type:Object,
        required:true
    },
  },
  setup(){
    const cartStore = useCartStore()

    return {cartStore}
  }
}

</script>
