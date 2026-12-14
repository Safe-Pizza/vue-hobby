<script setup>
defineProps({
    buttonTitle: { type: String, required: true }, //Variabel för text på knapp
})
</script>
<template>
    <button>{{ buttonTitle }}</button>
</template>
<style scoped>
button {
    min-width: 150px;
    max-height: 50px;
    padding: 10px 20px;
    border-radius: 5px;
    border-color: var(--accent-primary);
    background-color: var(--accent-primary);
    color: var(--text-on-accent);
    cursor: pointer;
    font-size: 1.2rem;
    font-weight: 600;
}

button:hover {
    background-color: var(--accent-primary-hover);
}
</style>