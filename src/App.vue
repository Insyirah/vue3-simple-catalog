<script>
import axios from "axios";
import {ref,onMounted, computed} from 'vue';
import Navbar from "./components/layouts/Navbar.vue";
import ProductCard from "./components/layouts/ProductCard.vue";
import Footer from "./components/layouts/Footer.vue";

export default{
  name:'App',
  components:{
    ProductCard,
    Navbar,
    Footer
  },

  setup() {

    // API data
    const products = ref([]);
    const categories = ref([]);

    let selectedCategory = ref('All');

    onMounted(async() => {
      // Fetch product
      const resProducts = await axios.get("https://fakestoreapi.com/products");
      products.value = await resProducts.data;

      //Fetch categories
      const resCategories = await axios.get("https://fakestoreapi.com/products/categories");
      categories.value = await ['All',...resCategories.data];
    })

    function selectCategory(category) {
      selectedCategory.value = category;
    }

    return {
      products,
      categories,
      selectedCategory,
      selectCategory
    }

  }
}





</script>

<template>
  <Navbar />
  <div class="min-h-screen bg-slate-50 p-6 ">
      <div class="mx-auto px-4">
        <div class="relative mb-6">
          <div class="absolute left-3 top-2"> <i class="fa fa-search text-primary " aria-hidden="true"></i></div>
            <input type="text"  placeholder="Search products..."
              class="w-full rounded-lg border pl-10 py-2 text-sm focus:outline-none focus:shadow-lg focus:shadow-blue-500/50 "
              />
        </div>
      
        <!-- Title -->
        <div class="flex px-2">
          <div class=" bg-primary w-4 rounded"></div>
          <div class="text-md text-primary font-bold ml-2">Categories</div>
        </div>
        <!-- Category -->
        <div class="flex flex-wrap justify-between p-2 w-fit rounded-md mb-4 cursor-pointer">
          <div v-for="category in categories"
          class="p-2 text-sm sm:text-base  hover:border-b-2 border-primary uppercase" 
          :class="{'border-b-2 ': selectedCategory === category}" @click="selectCategory(category)" >{{category}}</div>
        </div>
       
        <!-- Title -->
        <div class="flex p-2 mb-2">
          <div class=" bg-primary w-4 rounded"></div>
          <div class="text-md text-primary font-bold ml-2 py-1">Featured Products</div>
        </div>
 
        <!-- Product Grid -->
        <div  class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" >
          <ProductCard v-for="product in products" :key="product.id" :product="product"></ProductCard>
        </div>

      </div>
  </div>
  <Footer/>
</template>

<style scoped>

</style>
