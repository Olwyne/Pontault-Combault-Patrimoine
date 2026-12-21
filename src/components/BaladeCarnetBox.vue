<template>
        <div role="button" tabindex="0" @keydown.enter.self="$event.target.click()" @click="setActivePage('Balade'), setActiveWalk(balade),setActiveTitle('Balade'),setPreviousPage('Carnet'), setPreviousWalk('Carnet')" class="baladeBox row">
            <div class="thumbnailSize col-5">
                <img class="baladeThumbnail" v-bind:src="balade.photos" alt="" width="300" height="200" />
            </div>
            <div class="baladeInfo col-7 d-flex flex-column justify-content-between">
                <div class="baladeTitle">{{ balade.name }}</div>
                <div class="d-flex justify-content-between">
                    <div class="baladeDistance d-flex">
                        <div><img src="../img/distance-blue.svg" alt="" /></div>
                        <div class="align-self-end km">{{ balade.distance }}</div>
                    </div>
                    <div class="baladeDuration d-flex">
                        <div><img src="../img/chronometer-blue.svg" alt="" /></div>
                        <div class="align-self-end duration">{{ balade.duration}}</div>
                    </div>
                    <button type="button" class="delete" aria-label="Supprimer la balade du carnet" @click.stop="removeWalkCarnet(), setActivePage('Carnet')"><img src="../img/garbage-blue.svg" alt="" /></button>
                </div>
            </div>
        </div>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'

    export default {
        name:'BaladeCarnetBox',
        props:['balade'],
         data: function () {
            return {
               
            }
        },
        methods: {
            ...mapActions(useStore, [
                'deleteWalkFromStore',
                'setActivePage',
                'setActiveWalk',
                'setActiveTitle',
                'setPreviousPage',
                'setPreviousWalk'
            ]),
            removeWalkCarnet() {
                this.deleteWalkFromStore(this.balade)
                const stored = this.getLocalStoreWalk
                const parsed = JSON.stringify(stored); 
                localStorage.setItem('StorageWalk', parsed);
            },

        },
        mounted:function(){
        },
        computed:{
            ...mapState(useStore, [
                'getLocalStoreWalk',
            ]),
        },
    }
</script>
