<template>
    <div>
        <div class="homeHero">
            <div class="homeTitle">Découvrir<br />Pontault-Combault</div>
            <img class="homeImage" src="../img/home-image.jpg" alt="" width="796" height="448" />
        </div>
        <div class="homeBody">
            <div class="d-flex">
                <img class="float-start logoAsso" src="../img/logo-asso.svg" alt="Association pour la protection du patrimoine de Pontault-Combault" />
                <div class="caseLine">Partez à la découverte du patrimoine historique et naturel de Pontault-Combault !</div>
            </div>
            <div class="homeText">
                L'Association pour la protection du patrimoine de Pontault-Combault œuvre pour la sauvegarde et la valorisation du patrimoine de la ville.
                <br />Attachés à le faire connaître à chacun, nous avons développé cette application. Nous vous souhaitons de belles découvertes !
            </div>
            <div class="text-center mt-3">
                <div><a href="https://www.pontault-combault-patrimoine.fr/">Vers le site de l'association</a></div>
                <div><a href="https://www.pontault-combault-patrimoine.fr/mentionsLegales">Mentions légales</a></div>
            </div>
        </div>
    </div>
</template>

<script>
    export default {}
</script>

<style>
    .homeHero {
        position: relative;
    }

    .homeHero::before {
        content: "";
        position: absolute;
        inset: 0 0 40% 0;
        background: linear-gradient(rgba(0,0,0,0.55), transparent);
    }

    .homeTitle {
        z-index: 1;
        color: white;
        text-shadow: 1px 1px 9px rgba(0,0,0, 0.8);
        position: absolute;
        margin-left: 1em;
        text-shadow: 2px;
        font-size: 2em;
        margin-top: 0.5em;
        margin-bottom: 0.5em;
        line-height: 1.2em;
        font-weight: 500;
    }

    .homeImage {
        display: block;
        width: 100%;
        height: auto;
    }

    .homeBody {
        margin: 1em 1.5em;
    }

    .logoAsso {
        width: 5em;
        margin-right: 1em;
    }

    .caseLine {
        margin: auto;
        color: var(--darkbluePC);
        font-weight: 600;
    }

    .homeText {
        margin-top: 0.5em;
        color: var(--darkbluePC);
    }
</style>

