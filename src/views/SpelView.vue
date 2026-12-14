<script setup>
import FormGames from '@/components/FormGames.vue';
import TableGames from '@/components/TableGames.vue';
import { fetchGames, createGame, deleteGame } from '@/services/api';
import { ref, onMounted } from 'vue';

const games = ref([]);
const error = ref('');
const loading = ref(true)

async function loadData() {
    try {
        loading.value = true;
        games.value = await fetchGames();
    } catch (e) {
        console.error('5 fel' + e);
        error.value = `Något blev fel, ingen data kunde hämtas. Fel: ${e.message}`
    } finally {
        loading.value = false
    }
}

async function deleteData(id) {
    if (!confirm('Vill du verkligen radera?')) return
    try {
        await deleteGame(id)
        games.value = games.value.filter((i) => i.id !== id)
    } catch (e) {
        error.value = 'Kunde inte radera. ' + e.message
    }
}

async function addData(newGame) {
    try {
        const created = await createGame(newGame)
        games.value.push(created)
    } catch (e) {
        error.value = 'Kunde inte spara. ' + e.message
    }
}

onMounted(loadData);

</script>

<template>
    <div class="container">
        <section>
            <h1>Spel</h1>
            <p>Här kan du se alla inlagda spel, lägga till nya och ta bort spel.</p>

        </section>
        <section>
            <h2>Mina spel</h2>
            <p v-if="loading">Laddar spelen...</p>
            <p v-else-if="error">{{ error }}</p>
            <TableGames v-else :games="games" @delete="deleteData" />
        </section>
        <section>
            <h2>Lägg till spel</h2>
            <FormGames @add="addData" />
        </section>

    </div>
</template>

<style scoped>
.container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2em;
}
</style>