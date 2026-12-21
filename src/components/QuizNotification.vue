<template>
    <div class="QuizNotification" v-show="activeNotification">
        <div class="NotifText d-flex justify-content-center">
            <img class="NotifPoco" src="../img/poco-head2.png" alt="" /><p>Quiz de Poco à proximité</p>
           
        </div>
           <div class="NotifText d-flex justify-content-center">
              <p>{{getQuestionLocation}}</p>
           
        </div>
       
        <div class="d-flex justify-content-between">
            <button @click="setActivePage('Question'),activePage='Question',setActiveTitle('Question'),setPreviousPage('VisiteLibre')" type="button" class="btn NotifBtn">Faire le quiz</button>
            <button  @click="setQuestionLocation(null)"  type="button" class="btn NotifBtn">Continuer la visite</button>
        </div>
    </div>
</template>

<script>
 import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'

    export default {
        name:'QuizNotification',
        props: ["previousPage"],
        methods: {
            ...mapActions(useStore, [
                    'setActivePage',
                    'setActiveTitle',
                    'setPreviousPage',
                    'setQuestionLocation'
            ]),
            
           
        },
        computed:{
            ...mapState(useStore, [
                'getActivePage',
                'getActiveTitle',
                'getGameState',
                'getPreviousPage',
                'getPreviousLocation',
                'getQuestionLocation'
            ]),
            activeNotification(){
               
                 if(this.getGameState==true && this.getQuestionLocation!=null && this.getActivePage == "VisiteLibre" ){
                     return true
                 }
                 else{ 
                     return false
                }
            }
             
        }
    }
</script>

<style>
    .QuizNotification {
        background-color: var(--bluePC);
        margin: 1em;
        padding: 1em 1.3em;
        border-radius: 1em;
    }

    .NotifPoco {
       height:2em;
       margin-right: 0.5em;
    }

    .NotifText {
        color: white;
        margin-bottom: 1em;
    }

    .NotifText p{
        margin:0;
        display: flex;
        justify-content: center;
        flex-direction: column;
    }

    .NotifBtn{
        background-color: white;
        color:var(--darkbluePC);
        font-weight:600;
    }
</style>