<template>
    <div>
        <p v-if="error" class="questionStatus" role="alert">
            La question n'a pas pu être chargée. Vérifiez votre connexion.
            <button type="button" class="btn btn-link" @click="initQuestion">Réessayer</button>
        </p>
        <p v-else-if="!question.name" class="questionStatus" role="status">Chargement de la question…</p>
        <div class="questionTitle">{{question.name}}</div>
        <div class="text-center"><img class="questionImage" v-bind:src="question.photo" alt="Photo du lieu à reconnaître" /></div>
        <div class="answers" id="answers" v-show="question.name">
            <button type="button" class="anAnswer" @click="activePage='QuestionResult', setActivePage('QuestionResult'), setActiveTitle('Réponse'), setAnswer(question.goodAnswer)">{{question.goodAnswer}}</button>
            <button type="button" class="anAnswer" @click="activePage='QuestionResult', setActivePage('QuestionResult'), setActiveTitle('Réponse'), setAnswer(question.wrongAnswer1)">{{question.wrongAnswer1}}</button>
            <button type="button" class="anAnswer" @click="activePage='QuestionResult', setActivePage('QuestionResult'), setActiveTitle('Réponse'), setAnswer(question.wrongAnswer2)">{{question.wrongAnswer2}}</button>
            <button type="button" class="anAnswer" @click="activePage='QuestionResult', setActivePage('QuestionResult'), setActiveTitle('Réponse'), setAnswer(question.wrongAnswer3)">{{question.wrongAnswer3}}</button>
        </div>
        <div class="d-flex justify-content-center">
        <button type="button" @click="setActivePage('VisiteLibre'), setActiveTitle('Visite Libre')" class="backIcon btn btn-link"><img src="../img/back-blue.svg" alt="" /> Retour à la visite </button>
        </div>
    </div>
</template>

<script>
 import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'
 import { db } from '../config/db'
 import { ref, query as dbQuery, orderByKey, get } from 'firebase/database'

    export default {
        name: 'Question',
        components: {

        },
        data: function () {
            return {
                location:null,
                error:false,
                questions:[],
                question:{}
            }
        },
        mounted:function(){
           this.setQuestionLocation("Ancienne mairie de Pontault-Combault")
           if(this.getQuestions.length==0){
                this.initQuestion();
           }
           else{
               this.getQuestion()
           }
           var ul = document.getElementById('answers');
            for (var i = ul.children.length; i >= 0; i--) {
                ul.appendChild(ul.children[Math.random() * i | 0]);
            }
          
        },
        methods: {
            ...mapActions(useStore, [
                    'setActivePage',
                    'setActiveTitle',
                    'setQuestionLocation',
                    'addQuestions',
                    'deleteQuestions',
                    'setAnswer'
            ]),
            initQuestion(){
                let self=this
                self.error=false
                var query =  dbQuery(ref(db, 'app/questions/'), orderByKey());
                get(query)
                .then(function(snapshot) {
                    snapshot.forEach(function(childSnapshot) {
                        let result = childSnapshot.val()
                        if(result.location==self.getQuestionLocation){
                            self.addQuestions(childSnapshot.val())
                            self.questions=self.getQuestions
                            self.question=self.questions[0]
                        }
                      
                    });
                }).catch(() => { self.error=true });
                query =  dbQuery(ref(db, 'app/locations/'), orderByKey());
                get(query)
                .then(function(snapshot) {
                    snapshot.forEach(function(childSnapshot) {
                        if(childSnapshot.key==self.getQuestionLocation){
                            self.location=(childSnapshot.val());
                            self.question.photo=self.location.photos
                        }
                    
                    });
                }).catch(() => { self.error=true });
                
            },
            getQuestion(){
                this.questions=this.getQuestions
                this.question=this.questions[0]
            }
        },
        computed:{
            ...mapState(useStore, [
                'getActivePage',
                'getActiveTitle',
                'getGameState',
                'getPreviousPage',
                'getQuestionLocation',
                'getQuestions'
            ]),
        }
        
    }
</script>

<style>
    .questionTitle {
        color: var(--darkbluePC);
        text-align: center;
        font-size: 1.3em;
        margin: 1em 0;
        line-height: 1.2em;
        padding-right: 1em;
        padding-left: 1em;
        font-weight: 500;
    }

    .questionImage {
        max-width:100%;
        max-height:30vh;
    }

    .questionStatus {
        text-align: center;
        margin: 1em;
        color: var(--darkbluePC);
    }

    .anAnswer {
        display: block;
        width: 100%;
        border: 0;
        background-color: var(--bluePC);
        padding: 0.5em;
        margin-bottom: 1em;
        color: white;
        border-radius: 1em;
        text-align:center;
    }

    .answers {
        margin: 1em 2em;
    }

    .backIcon {
        height:3em;
        width: fit-content;
    }

    .backIcon img {
        height:100%;
    }
</style>