<script setup>
import { Heart } from '@lucide/vue';
</script>

<template>
    <div class="container">
        <section>
            <h1>Info</h1>
            <p>Här kan du läsa mina tankar om att arbeta med Vue.JS.</p>
        </section>
        <section>
            <h2>Mina tankar</h2>
            <h3>Installation</h3>
            <p>Jag installerade Vue.JS med npm-paket: <code>npm create vue@latest</code>. Det gick väldigt smidigt att
                komma igång efter installationen och eftersom jag tidigare arbetat med Vite som bygg-verktyg var det
                lätt att starta utvecklingservern och börja.
            </p>
            <h3>Vad gick bra?</h3>
            <p>Det har gått bra att arbeta med Vues komponenter och få dela upp projeketet i mindre byggstenar. Jag
                gillade att
                man kunde lägga logik och styling i samma fil och att man kunde skapa delar som går att återanvända,
                till exempel knappen i formuläret.
                Att kunna använda v-if och v-for direkt i html-koden var toppen för att visa data från APIet och att
                använda v-model i formulären krävde väldigt mycket mindre kod än vid användning av ren JavaScript.
            </p>
            <h3>Vad var svårt?</h3>
            <p>Det var lite stökigt i början att ha koll på Props och Emits och hur de flyttas mellan komponenterna.
                Upplevde att jag tappade bort mig lite i början om vad som skulle vara vart.
                Glömde ofta bort att man behöver sätta <code>.value</code> när jag använt ref eller reactive. Stötte på
                lite problem när jag skulle få ihop det sista med att lägga till spel i APIet men efter många
                <code>console.log</code>
                hittade jag tillslut att jag hade fel benämning på speltimmar och det var därför jag fick Bad Request på
                mitt POST-anrop.
            </p>
            <h3>Vue.JS
                <Heart /> Hanna?
            </h3>
            <p>Framåt skulle jag vilja arbeta mer med Vue.JS. Det har varit roligt att lära sig och kändes väldigt
                smidigt med mycket funktionallitet.
                Det känns som att det finns väldigt mycket mer att lära och redan nu upplevde jag Vue som lättarbetat
                och att man sparar mycket kodskrivande, speciellt upplevde jag det för eventlyssnare och formulärdata.
            </p>
        </section>

    </div>
</template>

<style scoped>
.container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2em;
}

code {
    color: var(--accent-secondary)
}
</style>