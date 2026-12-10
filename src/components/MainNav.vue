<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
    <nav>
        <ul>
            <li>
                <RouterLink to="/">Start</RouterLink>
            </li>
            <li>
                <RouterLink to="/spel">Spel</RouterLink>
            </li>
            <li>
                <RouterLink to="/info">Info</RouterLink>
            </li>
        </ul>
    </nav>
</template>

<style scoped>
ul {
    list-style: none;
    padding: 0;
    margin: 0;
}

li {
    display: inline-block;
    margin-right: -5px;
    border-bottom: 2px solid #ffffff00;
}

a {
    display: block;
    text-decoration: none;
    padding: 1em;
    text-align: center;
    color: #15F5BA;
    font-size: 1.8rem;
}
</style>