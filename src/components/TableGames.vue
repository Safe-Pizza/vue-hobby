<script setup>
defineProps({ games: { type: Array, default: () => [] } }); //prop för array från SpelView, om saknas tom array
defineEmits(['delete']);
import { User, Users, Check, X, Trash } from '@lucide/vue';
</script>
<template>
    <div class="table">
        <table>
            <thead>
                <tr>
                    <th>Namn</th>
                    <th>Plattform</th>
                    <th>Speltid (tim)</th>
                    <th>Betyg</th>
                    <th>Spelat klart</th>
                    <th>Multiplayer</th>
                    <th>Radera</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="game in games" :key="game.id"> <!-- Loop för att skriva ut games array-->
                    <td>{{ game.namn }}</td>
                    <td>{{ game.plattform }}</td>
                    <td>{{ game.speltid_timmar }}</td>
                    <td>{{ game.betyg }}</td>
                    <td class="center">
                        <!--Ikoner: Bock för true, kryss för false-->
                        <component :is="game.fardigspelat ? Check : X" :size="24"
                            :color="game.fardigspelat ? 'var(--true-color)' : 'var(--false-color)'" />
                    </td>
                    <td class="center">
                        <!-- Ikoner: Två gubbar för true, en gubbe för false -->
                        <component :is="game.multiplayer ? Users : User" :size="24" color="var(--accent-secondary)" />
                    </td>
                    <td class="delete-game center">
                        <!-- Ikong papperskorg med klick event för att radera ett spel från API och tabell. Skickar med ID. Emit till SpelView -->
                        <component @click="$emit('delete', game.id)" :is="Trash" :size="24" />
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<style scoped>
.table {
    background-color: var(--bg-secondary);
    border-radius: 10px;
    padding: 2em;
    overflow-x: auto;
}

table {
    width: 100%;
    text-align: left;
    color: var(--text-heading);
    font-size: 1.4rem;
    border-collapse: collapse;
}

thead {
    font-size: 1.4rem;
}

th,
td {
    border-bottom: 1px solid rgb(121, 121, 121);
    padding: 10px;
}

.center {
    text-align: center;
}

.delete-game {
    cursor: pointer;
}

@media screen and (max-width: 750px) {
    table {
        font-size: 1.2rem;
    }

    thead {
        font-size: 1.2rem;
    }
}
</style>