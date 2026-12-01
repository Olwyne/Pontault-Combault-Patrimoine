<template>
    <div>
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
                var query =  dbQuery(ref(db, 'app/walks/'), orderByKey());
                get(query)
                .then(function(snapshot) {
                    snapshot.forEach(function(childSnapshot) {
                        self.balades.push(childSnapshot.val());  
                    });
                });
            },

        }
        
    }
</script>