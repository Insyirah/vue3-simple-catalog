<template lang="">
    <!-- Header -->
    <header class="bg-white-60 p-4 flex flex-wrap justify-between items-center border  border-primary px-10 ">
      
    <!-- Title -->
    <RouterLink to="/"><h1 class="text-xl font-bold text-secondary-default">My Catalog</h1></RouterLink>
      
     <!-- Search Bar + Cart Icon -->
    <div class="flex items-center gap-4">
      <input v-if='false' type="text"  placeholder="Search products..."
        class="flex-1 w-full rounded-lg border px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
      />
      <a class="relative"><i class="fa fa-shopping-cart text-secondary-default" aria-hidden="true"></i>
        <span class="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-0.5 rounded-full text-white">
         {{count}}
        </span>
      </a>
    </div>
    
    </header>
</template>
<script>
export default {
    props:{
      count:{
        type:Number,
        default:0
      }
    }
}
</script>
<style lang="">
    
</style>