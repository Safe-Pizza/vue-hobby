<script setup>
import MainNav from './MainNav.vue';
</script>

<template>
    <header>
        <div class="container">
            <h1>Hobby</h1>
            <MainNav />
        </div>
        <div class="banner">
            <img src="../assets/images/banner.svg">
        </div>
    </header>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: space-between;
    padding: 2em;
}

.banner {
    max-width: 100%;
}

.banner img {
    width: 100%;
}

@media screen and (max-width: 750px) {
    .container {
        display: block;
        text-align: center;
    }
}
</style>