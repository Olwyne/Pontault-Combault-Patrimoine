<template>
    <div class="placeFooter fixed-bottom nav nav-fill">
        <button type="button" @click="setActivePage(getPreviousWalk),setActiveTitle(getPreviousWalk)" class="nav-item">
            <img src="../img/back-white.svg" alt="" />
            <span class="footerText">Retour</span>
        </button>
        <button type="button" class="nav-item" @click="openMap">
            <img src="../img/route-white.svg" alt="" />
            <span class="footerText">Aller au départ</span>
        </button>
        <button type="button" class="nav-item" @click="storeWalk">
            <img v-bind:src="heart" alt="" />
            <span class="footerText">Sauvegarder</span>
        </button>
    </div>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'

    export default {
        
        name:'BaladeFooter',
        props:['walk'],
        data: function () {
                return {
                    heart: "./img/heart-empty-white.svg"
                }
            },
         methods: {
            ...mapActions(useStore, [
                'addWalkToStore',
                'setPreviousPage',
                'setActivePage',
                'setActiveTitle'
            ]),
            storeWalk(){
                const stored = this.getLocalStoreWalk
               
                const present = stored.filter((item) => item.name === this.walk.name)
                if(present.length===0){
                    this.addWalkToStore(this.walk)
                    const parsed = JSON.stringify(this.getLocalStoreWalk); 
                    localStorage.setItem('StorageWalk', parsed);
                    this.heart="./img/heart-full-white.svg"
                }
            },
            openMap(){
                document.location.href="http://maps.google.com/?q="+ this.walk.gps[0][0] +" ," +this.walk.gps[0][1]; 
            },
            readStoreWalk(){
                const stored = this.getLocalStoreWalk
                const present = stored.filter((item) => item.name === this.getActiveWalk.name )
                if(present.length===0){
                    this.heart="./img/heart-empty-white.svg"
                }
                else{
                    this.heart="./img/heart-full-white.svg"
                }   
            }
        },
        mounted: function(){
            this.readStoreWalk()
        },
        computed: {
            ...mapState(useStore, [
                'getLocalStoreWalk',
                'getActiveWalk',
                'getPreviousWalk'
            ])
        }
    }
</script>
