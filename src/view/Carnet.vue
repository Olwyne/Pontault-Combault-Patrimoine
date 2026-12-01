<template>
    <div class="carnetcontainer">
        <div class="alert alert-primary" role="alert">
             Les données du carnet de visite sont sauvegardées dans le cache du navigateur. Si vous videz votre cache, vous perdrez vos sauvegardes. 
        </div>
        <BaladeCarnetBox  v-for="balade in getLocalStoreWalk" :balade="balade" :key="balade.name" />
        <LieuCarnetBox v-for="lieu in getLocalStoreLocation" :lieu="lieu" :key="lieu.name" />
    </div>
</template>

<script>
    import BaladeCarnetBox from '../components/BaladeCarnetBox.vue'
    import LieuCarnetBox from '../components/LieuCarnetBox.vue'
    import { mapState, mapActions } from 'pinia'
import { useStore } from '@/store/store'

    export default {
        components: {
            BaladeCarnetBox,
            LieuCarnetBox
        },
        data: function () {
            return {
                baladesCarnet: {
                    name:null
                },
                lieuxCarnet: {
                    name:null
                }
            }
        },
        mounted:function(){
        },
        methods: {
            ...mapActions(useStore, [
                'setActiveLocation',
                'setActivePage',
                'setActiveWalk',
                'setActiveTitle'
          ]),
        
        },
        computed:{
            ...mapState(useStore, [
                'getLocalStoreLocation',
                'getLocalStoreWalk'
            ])
        }
  
    }
</script>

<style>
    .carnetcontainer .alert {
    font-size: 0.7em;
    margin: 0.5em;
    padding: 0.5em;
    color:  var(--bluePC);
    background-color: #e7f4ff;
    border-color:   var(--bluePC);
    }
</style>