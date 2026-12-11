<script setup>
import MainNav from './MainNav.vue';
import TopBanner from './TopBanner.vue';
</script>

<template>
    <header>
        <TopBanner />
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