<script setup>
    import { RouterLink } from 'vue-router';
</script>
<template>
    <header>
        <div class="container">
            <h1>Hooby</h1>
        </div>
        <nav>
            <ul>
                <li><RouterLink to="/">Start</RouterLink></li>
                <li><RouterLink to="#">Meny2</RouterLink></li>
                <li><RouterLink to="#">Meny3</RouterLink></li>
            </ul>
        </nav>
    </header>
</template>