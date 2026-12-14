<script setup>
import { RouterLink } from 'vue-router';

import { ref } from 'vue'

const menuOpen = ref(false)

function toggleNav() {
    menuOpen.value = !menuOpen.value
}
</script>

<template>
    <div class="hamburger" @click="toggleNav">
        <div class="bar"></div>
        <div class="bar"></div>
        <div class="bar"></div>
    </div>
    <nav :class="{ open: menuOpen}">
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
    color: var(--accent-primary);
    font-size: 1.8rem;
}

a:hover {
    color: var(--accent-primary-hover);
}

a:active {
    color: var(--accent-primary-hover);
}

.router-link-active {
    border-bottom: 1px solid var(--accent-primary);
}

.hamburger {
    display: none;
    cursor: pointer;
}

@media screen and (max-width: 750px) {
    ul {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .hamburger {
        display: block;
    }

    .bar {
        width: 35px;
        height: 5px;
        border-radius: 5px;
        background-color: white;
        margin: 6px 0;
    }

    nav {
        display: none;
    }

    nav.open {
        display: block;
    }
}
</style>