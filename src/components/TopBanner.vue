<script setup>
defineProps({
    title: { type: String, required: true },
    image: { type: String, required: true },
})
</script>

<template>
    <!-- TopBanner, tar emot titel och sökväg till bild-->
    <div class="banner">
        <img :src="image" alt="">
        <div class="banner-text">
            <h1>{{ title }}</h1>
        </div>
    </div>
</template>

<style scoped>
.banner-text {
    text-align: center;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    width: 90%;
    max-width: 800px;
    z-index: 1;
}

.banner-text h1 {
    display: inline-block;
    line-height: 1.2em;
    background: linear-gradient(90deg,
            var(--accent-primary),
            var(--accent-secondary));

    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.banner {
    max-width: 100%;
    height: auto;
    position: relative;
    overflow: hidden;
}

.banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
</style>