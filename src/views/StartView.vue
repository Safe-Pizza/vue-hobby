<template>
    <div class="container">
        <section>
            <h2>Min hobby</h2>
            <p>På fritiden blir det en del spelande på diverse olika konsoler och det har väl tillslut blivit ett typ av
                fritidsintresse.</p>
            <p>För att se mina olika spel kan du gå in på min <RouterLink to="/spel" class="link">spel-sida</RouterLink>
                och kika vidare där.</p>
        </section>
    </div>
</template>

<style scoped>
.container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2em;
}

.link {
    color: var(--accent-primary);
}

.link:hover {
    color: var(--accent-primary-hover);
}
</style>