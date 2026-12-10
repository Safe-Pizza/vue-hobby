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