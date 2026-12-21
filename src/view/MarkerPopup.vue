<template>
  <l-marker
    :lat-lng="position"
    :title="title"
    :draggable="false"
  >
    <l-icon :icon-url="icontest" :icon-anchor="iconAnchor" :popup-anchor="[0, -iconAnchor[1]]" />
    <l-popup ><div role="button" tabindex="0" @keydown.enter.self="$event.target.click()" @click="setActivePage('Lieu', location); setActiveLocation(location),setActiveTitle('Lieu'),setPreviousPage('VisiteLibre')" v-html="text"></div></l-popup>
  </l-marker>
</template>

<script>
import { LMarker, LPopup, LIcon } from "@vue-leaflet/vue-leaflet";
import { mapActions } from 'pinia'
import { useStore } from '@/store/store'

export default {
  name: "MarkerPopup",
  components: {
    LMarker,
    LPopup,
    LIcon
  },
  props: {
    text: {
      type: String,
      default: "Aucune indication"
    },
    position: {
      type: Object,
      default: () => {}
    },
    title: {
      type: String,
      default: ""
    },
    icontest: {
      type: String,
      default: ""
      
    },
    iconAnchor: {
      type: Array,
      default: () => [18, 36]
    },
    location:{
      type:String,
      default:""
    }
  },
  methods:{
    ...mapActions(useStore, [
                'setActivePage',
                'setActiveTitle',
                'setActiveLocation',
                'setPreviousPage'
        ]),
  }
};
</script>