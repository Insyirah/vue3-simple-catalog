<script setup>
import axios from "axios";
import {ref,onMounted, computed} from 'vue';
import Navbar from "./components/layouts/Navbar.vue";

const searchQuery = ref('');
const filteredProducts = ref([]);

// API data
const products = ref([]);

onMounted(async() => {
// Fetch product
const res = await axios.get("https://fakestoreapi.com/products");
products.value = await res.data;


const filteredProducts = computed(()=>{

  let list = [...products.value]

  if(searchQuery){
    const search = searchQuery.toLowerCase();
    list = list.filter((p) => p.title.toLowerCase().include(search))
  }

  return list;


})

return{
  filteredProducts
}
  
})


</script>

<template>
  <Navbar/>
  <div class="min-h-screen bg-slate-50 p-6 ">
      <div class="mx-auto px-4">
       <!-- Product Grid -->
      <div class="text-xl text-primary border-l-8 border-primary p-2 mb-4 font-bold">Featured Products</div>
      <div
        class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        <div v-for="product in products"
        class="bg-white hover:shadow-md transition">
          <img class="w-full h-40 object-cover mb-4"
            :src="product.image"
          />
          <div class="p-4">
            <h2 class="text-lg font-semibold line-clamp-1">{{product.title}}</h2>
          <p class="text-gray-600 text-sm mb-2 line-clamp-2">{{ product.description }}</p>
            <span class="text-primary font-bold">RM{{ product.price }}</span>
          </div>
        
        </div>
       
      </div>
      </div>
  </div>
</template>

<style scoped>

</style>
