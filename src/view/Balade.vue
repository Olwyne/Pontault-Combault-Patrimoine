<template>
    <div>
        <div class="marginFooter">
            <div class="baladeMap">
                <l-map id="vuemap" :zoom="zoom" :center="center" @drag="updateDragMode(true)">
                    <l-tile-layer :url="url"></l-tile-layer>
                    <l-polyline :lat-lngs="polyline.latlngs"
                                :color="polyline.color" />
                    <marker-popup :position="formated(center)"
                                  :text="'<b>Vous êtes ici</b>'"
                                  :icontest="meIcon" />


                    <marker-popup :position="formated(starter)"
                                  :text="'<b>Début de la balade</b>'"
                                  :icontest="flagIcon" />


                    <marker-popup v-for="(marker,i) in markerList" :key="i"
                                  :position="formated(marker.coord)"
                                  :text="marker.text"
                                  :icontest="marker.category" 
                                  :location="marker.name"/>

                    <l-control>
                  <div @click="increaseCenter(); updateDragMode(false)" class="localisationButton">
                      <img src="../img/target-me.svg" />
                  </div>
              </l-control>
                </l-map>
            </div>
            <div class="baladeContainer">
                <div class="placeTitle">{{ walk.name }}</div>
                <div class="underPlaceTitle">
                    <div class="d-flex justify-content-between">
                        <div class="baladeDistance d-flex justify-content-center">
                            <div class="align-self-end"><img src="../img/distance-blue.svg" /></div>
                            <div class="align-self-end km">{{ walk.distance }}</div>
                        </div>
                        <div class="baladeDetails d-flex justify-content-center"><div class="align-self-end det">Détails</div></div>
                        <div class="baladeDuration d-flex justify-content-center">
                            <div class="align-self-end"><img src="../img/chronometer-blue.svg" /></div>
                            <div class="align-self-end duration">{{ walk.duration }}</div>
                        </div>
                    </div>
                    <div class="text-center"><img class="downArrow" src="../img/down-arrow.svg" /></div>
                </div>
            </div>
            <div class="text-center">
                <img class="placeImage" v-bind:src="walk.photos" />
            </div>
            <div class="lieuxList">
                <div>Sur le parcours :</div>
                <a src="" @click="setActivePage('Lieu', lieuBalade); setActiveLocation(lieuBalade),setActiveTitle('Lieu')" v-for="lieuBalade in walk.locations" v-bind:key="lieuBalade">- {{ lieuBalade }}</a>
            </div>
            <div class="placeBody">
                <div class="placeText" v-html="walk.description"></div>
            </div>
        </div>
        <BaladeFooter :walk="walk" />
    </div>
</template>


<script>
  import { db } from '../config/db'
  import { ref, query as dbQuery, orderByKey, get } from 'firebase/database'
  import { categoryMarker, meIcon, flagIcon } from '../config/markers'
  import {LMap, LTileLayer, LMarker, LPolyline, LControl} from '@vue-leaflet/vue-leaflet'
  import MarkerPopup from "./MarkerPopup.vue";
  import { latLng } from "leaflet";
  import BaladeFooter from '../components/BaladeFooter.vue'
  import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'

  export default {
    name: 'Balade',
 
    data () {
      return {
        markerList: [],
        meIcon, flagIcon,
        url: 'https://tile.openstreetmap.de/{z}/{x}/{y}.png',
        zoom: 13,
        center: [48.801255, 2.607598],
        starter: [],
        bounds: null,
        watchId : null, 
        attribution:
        '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors',
        polyline: {
          latlngs: [],
          color: "green"
        },
        walk:{
          name: null,
          description: null,
          distance: null,
          duration: null,
          photos: null,
          locations: []
        },
        balade:null,
        lieuxBalade: []
      };
    },
    watch:{
      newcoords:function(){
        this.polyline.latlngs=this.newcoords
      }
    }, 
    components: {
      LMap,
      LTileLayer,
      LMarker,
      LPolyline,
      LControl,
      MarkerPopup,
      BaladeFooter
    },
    methods: {
        ...mapActions(useStore, [
            'setActiveLocation',
            'setActivePage',
            'setActiveTitle'
        ]),
        formated(coords) {
            return latLng(coords)
        },
        updateDragMode(drag){
            if (drag){
              navigator.geolocation.clearWatch(this.watchId);
              this.watchId = null;
            }
            else {
              this.trackPosition();
            }
        },
        increaseCenter() {
            this.center = [this.center[0] + 0.000000000001, this.center[1] + 0.000000000001]
        },  
        trackPosition() {
            if (navigator.geolocation) {
              this.watchId = navigator.geolocation.watchPosition(this.successPosition, this.failurePosition, {enableHighAccuracy: true,
                  timeout: 15000,
                  maximumAge: 0,
                  })
            } 
            else {
              alert(`Browser doesn't support Geolocation`)
            }
        },
        successPosition: function (position) {
            this.center = [position.coords.latitude, position.coords.longitude]
        },
        failurePosition: function (err) {
            console.log("failure position")
        },
        addMarkerLocation() {
            let self = this
            var query = dbQuery(ref(db, 'app/locations/'), orderByKey());
            get(query)
                .then(function (snapshot) {
                    snapshot.forEach(function (childSnapshot) {
                        var name = (childSnapshot.val());
                        const { icon: catIcon, color: catColor } = categoryMarker(name.category)
            let textContent = "<div class='popupTitle' style='color:"+catColor+";'><b>"+name.name+"</b></div>"+"<div class='text-center'><img class='popupImage' src='"+name.photos+"' alt='err'></div>"
                        if (name.gps) {
                            for (var i = 0; i < self.walk.locations.length; i++) {
                                if (name.name == self.walk.locations[i]) {
                                    self.markerList.push({ coord: name.gps, text: textContent, category: catIcon,name:name.name })
                                }
                            }
                        }
                    });
                });
        },
        addWalk() {
            let self = this
            var query = dbQuery(ref(db, 'app/walks/'), orderByKey());
            get(query).then(function (snapshot) {
                snapshot.forEach(function (childSnapshot) {
                    var name = (childSnapshot.val());
                    self.start = name.gps[0]
                    if (name.name == self.walk.name) {
                        // new array: vue-leaflet does not watch in-place mutations
                        self.polyline.latlngs = [...self.polyline.latlngs, name.gps]
                        self.polyline.color = "#5b9bd5"
                    }
                });
            });
        },
    },
    mounted: function() {
      this.trackPosition()
      this.addMarkerLocation()
      this.addWalk()
      this.walk=this.getActiveWalk
      this.starter = this.walk.gps[0]
    },
    computed:{
        ...mapState(useStore, [
            'getActivePage',
            'getActiveWalk'
        ]),
    },
  };

</script>


<style>
    .baladeMap {
        height: 55vh;
    }

    .baladeContainer {
        padding: 0.5em;
        height: 17vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

        .baladeContainer .placeTitle {
            margin: 0;
            height: 30%;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

    .underPlaceTitle {
        height: 60%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding-right: 1em;
        padding-left: 1em;
    }

    .baladeDistance, .baladeDuration, .baladeDetails {
        text-align: center;
        color: var(--darkbluePC);
    }

    .downArrow {
        height: 0.9em;
    }

    .det {
        line-height: 1em;
        color: var(--darkbluePC);
    }

    .lieuxList {
        margin: 2em;
        color: var(--darkbluePC);
    }

        .lieuxList a {
            color: var(--bluePC);
            display: block;
        }

    .marginFooter {
        margin-bottom: 7em;
    }

    .leaflet-popup-tip, .leaflet-popup-content-wrapper {
      background-color: #fff; 
    }

    .leaflet-interactive {
        stroke: var(--bluePC);
        stroke-width: 6;
    }

    .leaflet-marker-icon {
      width: 35px !important;
    }

</style>

