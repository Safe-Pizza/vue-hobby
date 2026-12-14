<script setup>
import Button from './Button.vue';
import { ref } from 'vue';
import { ThumbsDownIcon, ThumbsUpIcon } from '@lucide/vue';

const namn = ref('');
const plattform = ref('');
const speltid = ref(0);
const betyg = ref(0);
const fardigspelat = ref(false);
const multiplayer = ref(null);

function submit() {
    console.log(namn.value + plattform.value + speltid.value + betyg.value + fardigspelat.value + multiplayer.value);
}

</script>

<template>
    <div class="form">
        <form @submit.prevent="submit">
            <div>
                <label for="namn">Namn</label>
                <input id="namn" type="text" v-model="namn" />
            </div>
            <div>
                <label for="plattform">Plattform</label>
                <input id="plattform" type="text" v-model="plattform" />
            </div>
            <div>
                <label for="speltid_timmar">Speltid (timmar)</label>
                <input id="speltid_timmar" type="number" v-model.number="speltid" />
            </div>
            <div>
                <label for="betyg">Betyg (1 = <component :is="ThumbsDownIcon" color="var(--false-color)" />, 10 = <component :is="ThumbsUpIcon" color="var(--true-color)" />)</label>
                <select id="betyg" v-model="betyg">
                    <option disabled value="">Välj betyg mellan 1-10</option>
                    <option :value="null">Ej spelat än</option>
                    <option :value="1">1</option>
                    <option :value="2">2</option>
                    <option :value="3">3</option>
                    <option :value="4">4</option>
                    <option :value="5">5</option>
                    <option :value="6">6</option>
                    <option :value="7">7</option>
                    <option :value="8">8</option>
                    <option :value="9">9</option>
                    <option :value="10">10</option>
                </select>
            </div>
            <div>
                <fieldset>
                    <legend>Färdigspelat?</legend>

                    <label>
                        <input type="radio" v-model="fardigspelat" :value="true" />
                        Ja
                    </label>

                    <label>
                        <input type="radio" v-model="fardigspelat" :value="false" />
                        Nej
                    </label>
                </fieldset>
            </div>
            <div>
                <fieldset>
                    <legend>För fler än 1 spelare?</legend>

                    <label>
                        <input type="radio" v-model="multiplayer" :value="true" />
                        Ja
                    </label>

                    <label>
                        <input type="radio" v-model="multiplayer" :value="false" />
                        Nej
                    </label>
                </fieldset>
            </div>
            <Button buttonTitle="Lägg till" type="submit" />
        </form>
    </div>
</template>
<style scoped>
label {
    display: block;
    font-size: 1.6rem;
    padding-bottom: 1rem;
}

input[type="text"],
input[type="number"],
select {
    box-sizing: border-box;
    width: 100%;
    padding: 10px;
    border-radius: 5px;
    margin-bottom: 2rem;
    font-size: 1.6rem;
    background-color: var(--bg-secondary);
    color: var(--text-heading);
    border: 1px solid rgba(240, 224, 224);
}

input[type="radio"] {
    accent-color: var(--accent-primary);
}

legend {
    font-size: 1.6rem;
}

fieldset {
    box-sizing: border-box;
    width: 100%;
    padding: 10px;
    border-radius: 5px;
    background-color: var(--bg-secondary);
    margin-bottom: 2rem;
}
</style>