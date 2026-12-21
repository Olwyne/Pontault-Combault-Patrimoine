<template>
    <div>
        <div class="questionTitle">{{question.name}}</div>
        <div class="text-center">
            <div class="result" id="result">Bonne réponse !</div>
        </div>
        <div class="resultText" v-html="question.description">

        </div>
        <div class="d-flex justify-content-center">
            <div>
                <button type="button" v-if="getQuestions.length>0" @click="setActivePage('Question'), setActiveTitle('Question')" class="backIcon btn btn-link"><img src="../img/next-blue.svg" alt="" /> Question suivante</button>
                <button type="button" @click="setActivePage('VisiteLibre'), setActiveTitle('VisiteLibre')" class="backIcon btn btn-link"><img src="../img/back-blue.svg" alt="" /> Retour à la visite </button>
            </div>
        </div>
    </div>
</template>

<script>
 import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'

    export default {
        name: 'QuestionResult',
        components: {

        },
        data: function () {
            return {
                location:null,
                questions:[],
                question:{}
            }
        },
        mounted: function () {
            this.checkAnswer();
        },
        methods: {
            ...mapActions(useStore, [
                    'setActivePage',
                    'setActiveTitle',
                    'setQuestionLocation',
                    'addQuestions',
                    'deleteQuestions'
            ]),
            checkAnswer(){
                this.question=this.getQuestions[0];
                if(this.question.goodAnswer==this.getAnswer){
                  document.getElementById("result").innerHTML ="Bonne réponse ! "
                }
                else{
                    document.getElementById("result").innerHTML ="Mauvaise réponse ! "
                }
                this.deleteQuestions(this.question)
                if(this.getQuestions.length==0){
                    this.setQuestionLocation(null)
                }

            }
        },
        computed:{
            ...mapState(useStore, [
                'getActivePage',
                'getActiveTitle',
                'getGameState',
                'getPreviousPage',
                'getQuestionLocation',
                'getQuestions',
                'getAnswer'
            ]),
        }
    }
</script>

<style>
    .resultText {
        margin: 1em 2em;
    }
</style>