<script setup>
import MainNav from './MainNav.vue';
</script>

<template>
    <header>
        <div class="container">
            <h1>Hobby</h1>
            <MainNav />
        </div>
    </header>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: space-between;
    padding: 2em;
}
</style>