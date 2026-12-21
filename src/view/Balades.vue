<template>
    <div>
        <p v-if="error" class="m-3 text-center" role="alert">Les balades n'ont pas pu être chargées. Vérifiez votre connexion.
            <button type="button" class="btn btn-link" @click="readWalks">Réessayer</button></p>
        <p v-else-if="loading" class="m-3 text-center" role="status">Chargement des balades…</p>
        <BaladeBox @click="setActivePage('Balade'), setActiveWalk(balade),setPreviousLocation(balade), setPreviousWalk('Balades'),setPreviousPage('Balade'),setActiveTitle('Balade')"  v-for="balade in balades" :balade="balade" :key="balade.name"/>
    </div>
</template>

<script>
    import BaladeBox from '../components/BaladeBox.vue'
    import { db } from '../config/db'
    import { ref, query as dbQuery, orderByKey, get } from 'firebase/database'
    import { mapActions } from 'pinia'
import { useStore } from '@/store/store'


    export default {
        components: {
            BaladeBox
        },
        data: function () {
            return {
                balades: [],
                loading: true,
                error: false,
                activePage: 'Balades'
            }
        },
        mounted: function(){
            this.readWalks()
        },
        methods: {
            ...mapActions(useStore, [
                'setActivePage',
                'setActiveWalk',
                'setActiveTitle',
                'setPreviousLocation',
                'setPreviousPage',
                'setPreviousWalk'
          ]),
            readWalks(){
                let self=this
                self.loading=true
                self.error=false
                self.balades=[]
                var query =  dbQuery(ref(db, 'app/walks/'), orderByKey());
                get(query)
                .then(function(snapshot) {
                    snapshot.forEach(function(childSnapshot) {
                        self.balades.push(childSnapshot.val());
                    });
                })
                .catch(function() { self.error=true })
                .finally(function() { self.loading=false });
            },

        }
        
    }
</script>