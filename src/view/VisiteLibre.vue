<template>
    <div>
        <p v-if="geoError" class="alert alert-warning m-2" role="alert">{{ geoError }}</p>
        <p v-if="loadError" class="alert alert-danger m-2" role="alert">Les lieux n'ont pas pu être chargés. Vérifiez votre connexion.</p>
        <p v-else-if="loading" class="m-2 text-center" role="status">Chargement de la carte…</p>
        <div class="categoriesBar">
            <ul class="nav nav-fill">
              <li class="nav-item">
                    <div class="nav-link">
                        <svg version="1.1" class="icon-cat" x="0px" y="0px"
                             viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve">
                        <path class="colorCatHistoire" d="M12,0.2c-4.6,0-8.3,3.7-8.3,8.3c0,6.2,8.3,15.3,8.3,15.3s8.3-9.1,8.3-15.3C20.3,3.9,16.6,0.2,12,0.2z M12,11.4
                          c-1.6,0-2.9-1.3-2.9-2.9s1.3-2.9,2.9-2.9s2.9,1.3,2.9,2.9S13.6,11.4,12,11.4z" />

                    </svg>
                    </div>
                    <div class="categoriesText">Histoire</div>
                </li>
                <li class="nav-item">
                    <div class="nav-link">
                        <svg version="1.1" class="icon-cat" x="0px" y="0px"
                             viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve">
                        <path class="colorCatCulture" d="M12,0.2c-4.6,0-8.3,3.7-8.3,8.3c0,6.2,8.3,15.3,8.3,15.3s8.3-9.1,8.3-15.3C20.3,3.9,16.6,0.2,12,0.2z M12,11.4
                          c-1.6,0-2.9-1.3-2.9-2.9s1.3-2.9,2.9-2.9s2.9,1.3,2.9,2.9S13.6,11.4,12,11.4z" />
                    </svg>
                    </div>
                    <div class="categoriesText">Culture</div>
                </li>
                <li class="nav-item">
                    <div class="nav-link">
                        <svg version="1.1" class="icon-cat" x="0px" y="0px"
                             viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve">
                        <path class="colorCatNature" d="M12,0.2c-4.6,0-8.3,3.7-8.3,8.3c0,6.2,8.3,15.3,8.3,15.3s8.3-9.1,8.3-15.3C20.3,3.9,16.6,0.2,12,0.2z M12,11.4
                          c-1.6,0-2.9-1.3-2.9-2.9s1.3-2.9,2.9-2.9s2.9,1.3,2.9,2.9S13.6,11.4,12,11.4z" />
                    </svg>
                    </div>
                    <div class="categoriesText">Nature</div>
                </li>
                <li class="nav-item">
                    <div class="nav-link">
                        <svg version="1.1" class="icon-cat" x="0px" y="0px"
                             viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve">
                        <path class="colorCatCulte" d="M12,0.2c-4.6,0-8.3,3.7-8.3,8.3c0,6.2,8.3,15.3,8.3,15.3s8.3-9.1,8.3-15.3C20.3,3.9,16.6,0.2,12,0.2z M12,11.4
                          c-1.6,0-2.9-1.3-2.9-2.9s1.3-2.9,2.9-2.9s2.9,1.3,2.9,2.9S13.6,11.4,12,11.4z" />



                    </svg>
                    </div>
                    <div class="categoriesText">Culte</div>
                </li>
                <li class="nav-item">
                    <div class="nav-link">
                        <svg version="1.1" class="icon-cat" x="0px" y="0px"
                             viewBox="0 0 24 24" style="enable-background:new 0 0 24 24;" xml:space="preserve">
                        <path class="colorCatParc" d="M12,0.2c-4.6,0-8.3,3.7-8.3,8.3c0,6.2,8.3,15.3,8.3,15.3s8.3-9.1,8.3-15.3C20.3,3.9,16.6,0.2,12,0.2z M12,11.4
                          c-1.6,0-2.9-1.3-2.9-2.9s1.3-2.9,2.9-2.9s2.9,1.3,2.9,2.9S13.6,11.4,12,11.4z" />



                    </svg>
                    </div>
                    <div class="categoriesText">Parc</div>
                </li>
            </ul>
        </div>
        <div class="visiteMap">
            <l-map id="vuemap" :zoom="zoom" :center="center" @drag="updateDragMode(true)">
              <l-tile-layer :url="url"></l-tile-layer>
              <l-polyline
                :lat-lngs="polyline.latlngs"
                :color="polyline.color"
              />
              <marker-popup
                :position="formated(center)"
                :text="'<b>Vous êtes ici</b>'"
                :icontest="meIcon"
                :icon-anchor="[12, 12]"
              />
              <marker-popup
                v-for="(marker,i) in markerList" :key="i"
                :position="formated(marker.coord)"
                :text="marker.text"
                :icontest="marker.category"
                :location="marker.name"
              ></marker-popup>

              <l-control>
                  <button type="button" @click="increaseCenter(); updateDragMode(false)" class="localisationButton" aria-label="Me localiser">
                      <img src="../img/target-me.svg" alt="" />
                  </button>
              </l-control>

            </l-map>
        </div> 
    </div>
</template>


<script>
  import { db } from '../config/db'
  import { ref, query as dbQuery, orderByKey, get } from 'firebase/database'
  import { categoryMarker, meIcon, pocoIcon } from '../config/markers'
  import {LMap, LTileLayer, LMarker, LPolyline, LControl} from '@vue-leaflet/vue-leaflet'
  import MarkerPopup from "./MarkerPopup.vue";
  import { latLng } from "leaflet";
  import { mapActions, mapState } from 'pinia'
import { useStore } from '@/store/store'


  export default {
    name: "maptest",
    props:["newcoords"],

    data () {
      return {
		markerList: [],
        meIcon, pocoIcon,
        url: 'https://tile.openstreetmap.de/{z}/{x}/{y}.png',
        zoom: 13,
        center: [48.801255, 2.607598],
        bounds: null, 
        watchId : null,
        geoError: "",
        loading: true,
        loadError: false,
        attribution:
        '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors',
        polyline: {
          latlngs: [],
          color: "green"
        }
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
      MarkerPopup
    },
    methods: {
       ...mapActions(useStore, [
              'setActivePage',
              'setActiveTitle',
      				'setActiveLocation',
      				'setQuestionLocation'
        ]),
      formated(coords) {
        return latLng(coords)
      }, 
      updateDragMode(drag){
        if (drag){
          navigator.geolocation.clearWatch(this.watchId);
          this.watchId = null;
          this.popUpQuestion();
        }
        else {
          this.trackPosition();
          this.popUpQuestion();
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
          this.geoError = "La géolocalisation n'est pas disponible sur cet appareil."
        }
      },
      successPosition: function(position) {
    		this.geoError = ""
    		this.center = [position.coords.latitude, position.coords.longitude]
    		this.checkPopUp(position)
    	},
  		checkPopUp(position){
  			let self=this
  			this.markerList.forEach(function(item) {
  				//calcul mathématique distance entre deux coordonnées
  				let a = Math.PI / 180
  				let lat1 =  item.coord[0]
  				let lat2 = position.coords.latitude
  				let lon1 = item.coord[1]
  				let lon2 =position.coords.longitude
  				lat1 = lat1 * a;
  				lat2 = lat2 * a;
  				lon1 = lon1 * a;
  				lon2 = lon2 * a;
  				let t1 = Math.sin(lat1) * Math.sin(lat2);
  				let t2 = Math.cos(lat1) * Math.cos(lat2);
  				let t3 = Math.cos(lon1 - lon2);
  				let t4 = t2 * t3;
  				let t5 = t1 + t4;
  				let rad_dist = Math.atan(-t5/Math.sqrt(-t5 * t5 +1)) + 2 * Math.atan(1);
  				if(((rad_dist * 3437.74677 * 1.1508) * 1.6093470878864446 * 1000)<30){
  					let questions= [];
  					var query =  dbQuery(ref(db, 'app/questions/'), orderByKey());
  					get(query)
  					.then(function(snapshot) {
  						snapshot.forEach(function(childSnapshot) {
  							
  							let result = childSnapshot.val()
  							if(result.location==item.name){
  								questions.push(result)
  							}
  						});
  						if(questions.length>0){
  							self.setQuestionLocation(item.name)
  						}
  					});  					
  				}       
        });
  		},
      failurePosition: function(err) {
        this.geoError = err.code === 1
          ? "La localisation est refusée : autorisez-la dans les réglages du navigateur pour suivre votre position."
          : "Votre position est introuvable pour le moment."
      },
      measure(lat1, lon1, lat2, lon2){ 
          var R = 6378.137;
          var dLat = lat2 * Math.PI / 180 - lat1 * Math.PI / 180;
          var dLon = lon2 * Math.PI / 180 - lon1 * Math.PI / 180;
          var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
          Math.sin(dLon/2) * Math.sin(dLon/2);
          var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
          var d = R * c;
          return d * 1000;
      },
      popUpQuestion(){
          if (this.getGameState){
            let self=this
            var locQ;
            var query =  dbQuery(ref(db, 'app/questions/'), orderByKey());
            get(query)
            .then(function(snapshot) {
              snapshot.forEach(function(childSnapshot) {
                var name = (childSnapshot.val());
                locQ = name.location;
                var query2 =  dbQuery(ref(db, 'app/locations/'), orderByKey());
                get(query2)
                .then(function(snapshot) {
                  snapshot.forEach(function(childSnapshot) {
                    var name2 = (childSnapshot.val());
                    if (name.location == name2.name){
                        let catColor = "#435368";
                        var catIcon = pocoIcon                      
                        let textContent = "<div class='popupTitle' style='color:"+catColor+";'><b>"+name2.name+"</b></div>"+"<div class='text-center'><img class='popupImage' src='"+name2.photos+"' alt='err'></div>"
                        self.markerList.push({coord: name2.gps, text: textContent, category: catIcon, name:name2.name})
                    }
                  });
                });
              });
            });
          }
      },
      addMarkerLocation(){
        let self=this
        self.loading=true
        self.loadError=false
        var query =  dbQuery(ref(db, 'app/locations/'), orderByKey());
        get(query)
        .then(function(snapshot) {
          snapshot.forEach(function(childSnapshot) {
			     var name = (childSnapshot.val());
           const { icon: catIcon, color: catColor } = categoryMarker(name.category)
           let textContent = "<div class='popupTitle' style='color:"+catColor+";'><b>"+name.name+"</b></div>"+"<div class='text-center'><img class='popupImage' src='"+name.photos+"' alt='' width='300' height='200'></div>"
           if(name.gps) {
           self.markerList.push({coord: name.gps, text: textContent, category: catIcon, name:name.name})
           }
          });
        })
        .catch(function() { self.loadError=true })
        .finally(function() { self.loading=false });
      },
    },
    mounted() {
		this.trackPosition()
		this.addMarkerLocation()
		this.popUpQuestion()
    },
    updated: function () {
      this.$nextTick(function () {})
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
    },
  };

</script>


<style>    
    .categoriesBar {
        color: var(--darkbluePC);
        height:11vh;
        width: 100%;
    }

    .categoriesBar ul {
        width: 100%;
    }

    .categoriesBar .nav-item {
        height:100%;
    }

    .categoriesBar .nav {
        padding-bottom: 2%;
        padding-top:2%;
        height:100%;
    }

    .categoriesBar .nav-link {
        padding:0;
        height:70%;
    }

    .icon-cat {
        height: 100%;
    }

    .categoriesText {
        height:26%;
        display: flex;
        flex-direction:column;
        font-size: 87%;
    }

    .colorCatCulture {
        fill: var(--catCulture);
    }

    .colorCatHistoire {
        fill: var(--catHistoire);
    }

    .colorCatCulte {
        fill: var(--catCulte);
    }

    .colorCatNature {
        fill: var(--catNature);
    }

    .colorCatParc {
        fill: var(--catParc);
    }
    
    .visiteMap {
        height:75vh;
    }

    .localisationButton img {
        width: 40px;
    }

    .localisationButton {
            padding: 3px;
            background-color: white;
            box-shadow: 0 1px 5px rgba(0,0,0,0.65);
            border-radius: 4px;
            border:none;
    }

    .leaflet-bar a, leaflet-bar, .leaflet-bar a:hover {
        color:var(--darkbluePC);
    }

    .leaflet-popup-tip-container{
        margin-top: -1px;
    }

    .leaflet-popup-content-wrapper {
        color: white;
        font-family: 'Roboto', sans-serif;
        border-radius: 0;
        width: 15em;
    }

    .leaflet-popup-content{
        margin:0.7em;
        line-height: initial;
        color: #44546a;
    }

    .leaflet-container a.leaflet-popup-close-button {
        color:white;
        font-size: 1em;
        display: none;
    }
    
    .popupImage {
        height: auto;
        max-width:100%;
        max-height: 10em;
    }

    .popupTitle {
        font-size:1em;
        text-align: center;
        
        padding-bottom: 0.7em;
    }

    .leaflet-marker-icon {
      width: 35px !important;
    }
           
</style>