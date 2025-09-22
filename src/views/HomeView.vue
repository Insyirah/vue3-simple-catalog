<template>
  <div class="">
        <section id="home" class="scroll-mt-20 py-10">
          <div class="max-w-7xl mx-auto sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-10">

            <!-- Left Content -->
            <div class="text-center lg:text-left max-w-xl">
              <h1 class="text-4xl sm:text-5xl font-bold text-primary leading-tight mb-4">
                Grab the Hottest Deals on Quality Products
              </h1>
              <p class="text-gray-700 text-base sm:text-lg mb-6">
                Premium deals and handpicked offers on everything you need. Get in early and lead the way with the latest trends.
              </p>
              <div class="flex justify-center lg:justify-start gap-4">
                <a href="#products" class="px-6 py-3 bg-secondary-default text-white text-sm font-semibold rounded-lg shadow hover:bg-pink-600 transition">Shop NOW</a>
                <a href="#offers" class="px-6 py-3 bg-secondary-default text-white text-sm font-semibold rounded-lg shadow hover:bg-pink-600 transition">View Offers </a>
              </div>
            </div>

            <!-- Right Image -->
            <div class="w-full lg:w-1/2 flex justify-center">
               <img src="/images/shop.png" alt="Hero Product" class="w-3/4 lg:w-full mx-auto rounded-lg">
               <!-- <a href="https://www.flaticon.com/free-stickers/online-shopping" title="online shopping stickers">Online shopping stickers created by Stickers - Flaticon</a> -->
            </div>
          </div>
        </section>

        <section id="products" class="scroll-mt-20 py-10">
          <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
             <!-- Searchbar -->
              <div class="relative mb-6">
                <div class="absolute left-3 top-2"> <i class="fa fa-search text-primary " aria-hidden="true"></i></div>
                  <input v-model="searchKeyword" type="text"  placeholder="Search products..."
                    class="w-full rounded-lg border pl-10 py-2 text-sm focus:outline-none focus:shadow-lg focus:shadow-purple-500/50 "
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
                <div class="text-md text-primary font-bold ml-2">Featured Products</div>
              </div>
              <!-- Product Grid -->
              <div v-if="filteredProducts.length>0"  class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" >
                <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product"></ProductCard>
              </div>
              <!-- Empty State -->
              <div v-else class="flex flex-col items-center justify-center text-center py-10">
                <h2 class="text-xl font-semibold text-primary">Oops! No products found</h2>
                <p class="text-gray-500 text-sm mt-2">Try searching with another keyword or reset filters.</p>
              </div>
          </div>
        </section>

        <!-- Offers -->
        <section id="offers" class="scroll-mt-20 py-10">
          <Offers/>
        </section>
       
  </div>
</template>

<script>
import axios from "axios";
import {ref,onMounted, computed, watch} from 'vue';
import ProductCard from "../components/layouts/ProductCard.vue";
import Offers from "../components/layouts/Offers.vue";
import loader from '@/utils/loader';

export default{
  name:'Home',
  components:{
    ProductCard,
    Offers
  },

  setup() {

    // API data
    const products = ref([]);
    const categories = ref([]);

    let selectedCategory = ref('All');
    const searchKeyword = ref('');

    onMounted(async() => {
      // Fetch product
      const resProducts = await axios.get("https://fakestoreapi.com/products");
      products.value = await resProducts.data;

      //Fetch categories
      const resCategories = await axios.get("https://fakestoreapi.com/products/categories");
      categories.value = await ['All',...resCategories.data];

      setTimeout(() => {
        loader.hide()
      }, 500);

    })

    // derived filtered data
    const filteredProducts = computed(() =>{
      let filteredData = products.value;

      if(searchKeyword.value){
        filteredData = filteredData.filter((item) => {
                return item.title
                    .toUpperCase()
                    .includes(searchKeyword.value.toUpperCase())
          })
      }

    // watchers to trigger loaders on category change
    watch(selectedCategory ,()=>{
      loader.show();
      setTimeout(() => {
        loader.hide()
      }, 300);
    })

      // Filter by category (ignore if "All")
    if (selectedCategory.value && selectedCategory.value !== "All") {
      filteredData = filteredData.filter((item) => {
        return item.category === selectedCategory.value;
      });
    }

      return filteredData;
    })

    function selectCategory(category) {
      selectedCategory.value = category;
    }

    return {
      products,
      categories,
      selectedCategory,
      selectCategory,
      searchKeyword,
      filteredProducts,
    }
  }
}
</script>

