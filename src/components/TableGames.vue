<script setup>
defineProps({ games: { type: Array, default: () => [] } })
</script>
<template>
    <div class="table">
        <table>
            <thead>
                <tr>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th></th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="game in games" :key="game.id">
                    <td>{{ game.namn }}</td>
                    <td>{{ game.plattform }}</td>
                    <td>{{ game.speltid_timmar }}</td>
                    <td>{{ game.betyg }}</td>
                    <td>{{ game.fardigspelat }}</td>
                    <td>{{ game.multiplayer }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>