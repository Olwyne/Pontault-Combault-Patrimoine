<template>
    <div role="button" tabindex="0" @keydown.enter.self="$event.target.click()" @click="setActivePage('Lieu'), setActiveLocation(lieu.name),setActiveTitle('Lieu'),setPreviousPage('Carnet')" class="baladeBox row">
        <div class="thumbnailSize col-5">
            <img class="baladeThumbnail" v-bind:src="lieu.photos" alt="" width="300" height="200" />
        </div>
        <div class="baladeInfo col-7 d-flex flex-column justify-content-between">
            <div class="baladeTitle">{{lieu.name}}</div>
            <div class="d-flex justify-content-between">
                <div class="baladeDistance d-flex">
                </div>
                <div class="baladeDuration d-flex">
                </div>
                <button type="button" @click.stop="removeLocationCarnet()" class="delete" aria-label="Supprimer le lieu du carnet"><img src="../img/garbage-blue.svg" alt="" /></button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'

    export default {
        name:'LieuCarnetBox',
        props:['lieu'],
        methods: {
            ...mapActions(useStore, [
                'deleteLocationFromStore',
                'setActivePage',
                'setActiveLocation',
                'setActiveTitle',
                'setPreviousPage'
            ]),
            removeLocationCarnet() {
                this.deleteLocationFromStore(this.lieu)
                const stored = this.getLocalStoreLocation
                const parsed = JSON.stringify(stored); 
                localStorage.setItem('StorageLocations', parsed);
            },

        },
        computed:{
            ...mapState(useStore, [
                'getLocalStoreLocation',
            ]),
        },
    }
</script>