<template>
  <Navbar/>
  
  <main class="min-h-screen bg-slate-50 p-6 ">
    <!-- <nav>
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/about">Go to About</RouterLink>
  </nav> -->
    <RouterView />
  </main>
  <Footer/>
</template>

<script>
  import Navbar from "./components/layouts/Navbar.vue";
  import Footer from "./components/layouts/Footer.vue";
  export default{
    name:'App',
    components:{
      Navbar,
      Footer
    }
  }
</script>
