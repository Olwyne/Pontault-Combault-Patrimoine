<template>
    <div id="appContainer">
        <PopUpAccessibilite />
        <header class="topPage fixed-top">
            <div class="pageTitle d-flex justify-content-center"><h1 class="centerPageTitle">{{ getActiveTitle }}</h1></div>
            <Navigation />
        </header>
        <div class="underTopPage"></div>
        <UpdateNotification />
        <!-- <QuestionResult /> -->
        <main><component class="app-content" :is="getActivePage" :walk="walk" :lieu="lieu"></component></main>
        <QuizNotification class="fixed-bottom" :previousPage="getActivePage" />
    </div>
</template>

<script>
import Navigation from './view/Navigation.vue'
import Accueil from './view/Accueil.vue'
import VisiteLibre from './view/VisiteLibre.vue'
import Balades from './view/Balades.vue'
import Carnet from './view/Carnet.vue'
import Lieu from './view/Lieu.vue'
import Balade from './view/Balade.vue'
import Jeu from './view/Jeu.vue'
import UpdateNotification from './components/UpdateNotification.vue'
import PopUpAccessibilite from './components/PopUpAccessibilite.vue'

    import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'


    //Pour test
    import Question from './components/Question.vue'
    import QuestionResult from './components/QuestionResult.vue'
    import QuizNotification from './components/QuizNotification.vue'

export default {
    name: "app",
        components: {
        Navigation,
        Accueil,
        VisiteLibre,
        Balades,
        Carnet,
        Lieu,
        Balade,
        Jeu,
        UpdateNotification,
        PopUpAccessibilite,


        //pour tests
        Question,
        QuestionResult,
        QuizNotification
    },
    data: function () {
        return {
            //activePage:  'Accueil',
            // pour test
            activePage: 'Accueil',
            pageTitle: 'Accueil',
            walk:null,
            lieu: null,
        }
    },
    methods: {
        ...mapActions(useStore, [
                'addLocationToStore',
                'setActivePage',
                'addWalkToStore',
                'setActiveTitle',
                'setGameState'
        ]),
    },
    computed:{
            ...mapState(useStore, [
                'getActivePage',
                'getActiveTitle',
                'getGameState',
                'getPreviousPage',
                'getGameState'
            ]),
    },
	mounted: function(){
            this.setActivePage(this.activePage)
            this.setActiveTitle(this.pageTitle)
            if (localStorage.getItem('StorageLocations')) {
                try {
                    const lieuxCarnet = JSON.parse(localStorage.getItem('StorageLocations'));
                    lieuxCarnet.forEach(lieu => {
                         this.addLocationToStore(lieu)
                    });
                   
                } catch(e) {
                    localStorage.removeItem('StorageLocations');
                }
            }
            if (localStorage.getItem('StorageWalk')) {
                try {
                    const walkCarnet = JSON.parse(localStorage.getItem('StorageWalk'));
                    walkCarnet.forEach(walk => {
                         this.addWalkToStore(walk)
                    });
                   
                } catch(e) {
                    localStorage.removeItem('StorageWalk');
                }
            }

        this.$nextTick(() => {
             if( navigator.userAgent.match(/Android/i)
            || navigator.userAgent.match(/webOS/i)
            || navigator.userAgent.match(/iPhone/i)
            || navigator.userAgent.match(/iPad/i)
            || navigator.userAgent.match(/iPod/i)
            || navigator.userAgent.match(/BlackBerry/i)
            || navigator.userAgent.match(/Windows Phone/i)
            ){
                let  elem=document.getElementById("appContainer")
                if (elem.requestFullscreen) {
                    elem.requestFullscreen();
                } else if (elem.mozRequestFullScreen) { /* Firefox */
                    elem.mozRequestFullScreen();
                } else if (elem.webkitRequestFullscreen) { /* Chrome, Safari and Opera */
                    elem.webkitRequestFullscreen();
                } else if (elem.msRequestFullscreen) { /* IE/Edge */
                    elem.msRequestFullscreen();
                }
                screen.orientation.lock("portrait").catch(() => {});
            }

        });
        
        if (localStorage.getItem('GameState')) {
                try {
                    this.setGameState(JSON.parse(localStorage.getItem('GameState')))
                } catch(e) {
                    localStorage.removeItem('GameState');
                }
        }
        else{
            const parsed = JSON.stringify(this.getGameState); 
            localStorage.setItem('GameState', parsed);
        }
           
    }
}
</script>

<style>
    :root {
        --bluePC: #5b9bd5;
        --darkbluePC: #44546a;
        --catCulture: #E66F13;
        --catHistoire: #741d89;
        --catCulte: #A21414;
        --catNature: #539312;
        --catParc: #d9d217;
    }

    html,
    body {
        margin: 0;
        padding: 0;
        height: 100%;
        width: 100%;
        font-family: 'Roboto', sans-serif;
    }

    /* Bootstrap 4 link look (Bootstrap 5 underlines links and changed the blue) */
    a {
        color: #007bff;
        text-decoration: none;
    }

    a:hover {
        color: #0056b3;
        text-decoration: underline;
    }

    .topPage {
        background-color: var(--bluePC);
        height: 14vh;
    }

    .underTopPage{
         height: 14vh;
    }

    .pageTitle {
        color: white;
        text-align: center;
        font-size: 1.3rem;
        height: 50%;
        position: relative;
    }

    .centerPageTitle {
        margin: 0;
        font-size: inherit;
        font-weight: inherit;
        position: absolute;
        top: 50%;
        -ms-transform: translateY(-50%);
        transform: translateY(-50%);
    }
</style>