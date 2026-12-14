<script setup>
import { useRoute } from 'vue-router';
import MainNav from './MainNav.vue';
import TopBanner from './TopBanner.vue';
import { computed } from 'vue';
import bannerImg from '@/assets/images/banner.webp';

const route = useRoute();
const showBanner = computed(() => route.meta.banner === true); //Computed<Bool> för om banner ska visas eller ej

</script>

<template>
    <header>
        <!-- If-sats om TopBanner ska visas -->
        <TopBanner v-if="showBanner" title="Hobby" :image="bannerImg" />
        <div class="container">
            <MainNav />
        </div>
    </header>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: flex-start;
    padding: 2em;
}

@media screen and (max-width: 750px) {
    .container {
        display: block;
        text-align: center;
    }
}
</style>