<template>
    <div class="max-w-7xl scroll-mt-20 mx-auto">
        <h2 class="text-3xl font-bold text-center mb-2 text-primary">Special Offers</h2>
        <p class="text-center text-gray-600 mb-12">Take advantage of these limited-time offers</p>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div v-for="offer in offers" :key="offer.id" 
            :class="[offer.bgColor,'rounded-xl overflow-hidden shadow-sm transition-transform duration-300 hover:scale-105']">
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <h3 :class="[offer.textColor,'text-xl font-semibold']">{{ offer.title }}</h3>
                        <span class="flex items-center justify-center bg-white w-15 h-10 rounded-full p-3 shadow-md">
                            <i :class="[offer.textColor,'fa fa-gift text-xl' ]" aria-hidden="true"></i>
                        </span>
                    </div>

                    <p class="text-gray-700 mb-6">{{ offer.description }}</p>
                    <div class="flex items-center text-gray-600 mb-6">
                        <i class="fa fa-clock-o mr-2" aria-hidden="true"></i>
                        <span>Ends on {{ offer.endDate }}</span>
                    </div>

                    <div class="bg-white rounded-lg p-4 mb-4">
                        <p class="text-sm text-gray-500 mb-1">Use code</p>
                        <p class="font-bold font-mono text-lg">{{ offer.code }}</p>
                    </div>

                    <button :class="[offer.textColor,'w-full py-3 rounded-lg font-semibold border border-secondary-default hover:bg-white transition-colors duration-300']">
                        Claim Offer
                    </button>
                </div>

            </div>
        </div>
    </div>
</template>
<script setup>
import {ref} from 'vue';

const offers = ref([
    {
        id:1,
        title:'Mid Year Sale',
        description:'Up to 30% off Mid Year Sale',
        discount:'30%',
        endDate:'2025-09-31',
        bgColor:'bg-blue-200',
        textColor:'text-blue-700',
        code:'MID2025YEAR'
    },
    {
        id:2,
        title:'New Launch Sale',
        description:'Unlock a free mystery item on your first order',
        discount:'30%',
        endDate:'2025-12-30',
        bgColor:'bg-purple-200',
        textColor:'text-purple-700',
        code:'LAUNCH2025'
    },
    {
        id:2,
        title:'September Sale',
        description:'Up to 90% off on our september sale collection',
        discount:'30%',
        endDate:'2025-10-1',
        bgColor:'bg-pink-200',
        textColor:'text-pink-700',
        code:'SEPTSALE2025'
    },
])
</script>
<style lang="">
    
</style> 