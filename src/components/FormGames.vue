<script setup>
import Button from './Button.vue';
import { reactive, ref } from 'vue';
import { ThumbsDownIcon, ThumbsUpIcon } from '@lucide/vue';

const emit = defineEmits(['add']);
const errors = ref([]);

//Reaktivt objekt för formulärinputs
const formInputs = reactive({
    namn: '',
    plattform: '',
    speltid_timmar: 0,
    betyg: '',
    fardigspelat: null,
    multiplayer: null
});

//Skicka objekt från formulär till SpelView för att skapa nytt spel i API
function submit() {
    errors.value = []; //Töm array för felmeddelande

    //Kontroll av inputfält
    if (!formInputs.namn.trim()) {
        errors.value.push('Namn måste fyllas i')
    }

    if (!formInputs.plattform.trim()) {
        errors.value.push('Plattform måste fyllas i')
    }

    if (formInputs.speltid_timmar < 0) {
        errors.value.push('Speltid måste vara ett positivt heltal')
    }

    if (formInputs.fardigspelat === null) {
        errors.value.push('Färdigspelat måste fyllas i')
    }

    if (formInputs.multiplayer === null) {
        errors.value.push('Fler än 1 spelare måste fyllas i')
    }

    //Kontrollerar att inga fel finns kvar
    if (errors.value.length > 0) return;

    //Skapar spel-objekt
    const newGame = { ...formInputs };

    //Hanterar betyg, om är tomt eller null ta bort från objektet
    if (newGame.betyg === '' || newGame.betyg === null) {
        delete newGame.betyg
    };

    //Skickar event till SpelView
    emit('add', { ...newGame });

    //Töm formulär
    formInputs.namn = '',
        formInputs.plattform = '',
        formInputs.speltid_timmar = 0,
        formInputs.betyg = '',
        formInputs.fardigspelat = null,
        formInputs.multiplayer = null

}

</script>

<template>
    <ul v-if="errors" v-for="error in errors" class="error-msg"><!-- Lista för felmeddelande om det finns -->
        <li>{{ error }}</li>
    </ul>
    <div class="form">
        <form @submit.prevent="submit"> <!-- Formulär med event prevent default -->
            <!-- FORMULÄRFÄLT -->
            <div>
                <label for="namn">Namn</label>
                <input id="namn" type="text" v-model="formInputs.namn" />
            </div>
            <div>
                <label for="plattform">Plattform</label>
                <input id="plattform" type="text" v-model="formInputs.plattform" />
            </div>
            <div>
                <label for="speltid_timmar">Speltid (timmar)</label>
                <input id="speltid_timmar" type="number" v-model.number="formInputs.speltid_timmar" min="0" />
            </div>
            <div>
                <label for="betyg">Betyg (1 =
                    <component :is="ThumbsDownIcon" color="var(--false-color)" />, 10 =
                    <component :is="ThumbsUpIcon" color="var(--true-color)" />)
                </label>
                <select id="betyg" v-model="formInputs.betyg">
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
                        <input type="radio" v-model="formInputs.fardigspelat" :value="true" />
                        Ja
                    </label>

                    <label>
                        <input type="radio" v-model="formInputs.fardigspelat" :value="false" />
                        Nej
                    </label>
                </fieldset>
            </div>
            <div>
                <fieldset>
                    <legend>För fler än 1 spelare?</legend>

                    <label>
                        <input type="radio" v-model="formInputs.multiplayer" :value="true" />
                        Ja
                    </label>

                    <label>
                        <input type="radio" v-model="formInputs.multiplayer" :value="false" />
                        Nej
                    </label>
                </fieldset>
            </div>
            <!-- KNAPP FÖR SUBMIT AV FORMULÄR -->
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

.error-msg {
    color: var(--false-color);
    font-size: 1.6rem;
}
</style>