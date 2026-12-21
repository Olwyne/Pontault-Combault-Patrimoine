<template>
    <div class="" role="button" tabindex="0" @keydown.enter.self="$event.target.click()" @click="updatePage('Balade', balade),setActiveTitle('Balade')">
            <div class="baladeBox row">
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
                            <div class="align-self-end duration">{{ balade.duration }}</div>
                        </div>
                    </div>
                </div>
            </div>
    </div>

</template>

<script>
    import { mapActions } from 'pinia'
import { useStore } from '@/store/store'

    export default {
        name:'BaladeBox',
        props:['balade'],
        methods:{
            ...mapActions(useStore, [
                'setActiveTitle'
            ]),
            updatePage: function (location,balade) {
                const datas={
                    location: location,
                    walk:balade
                }
                this.$emit('updatePage', datas)
            },
        }
    }
</script>

<style>
    .baladeBox {
    margin: 1em;
}

.thumbnailSize {
    height: 7em;
    padding: 0;
}

.baladeThumbnail {
    height: 100%;
    width: 100%;
    object-fit: cover;
}

.baladeInfo {
    color: var(--darkbluePC);
    padding-right: 0;
}

.baladeDistance .km, .baladeDuration .duration {
    padding-left: 0.3em;
}

.baladeDistance img, .baladeDuration img, .delete img {
    height: 1.5em;
}

.duration, .km {
    line-height: 1em;
}
</style>