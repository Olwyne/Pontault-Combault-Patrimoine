import { defineStore } from 'pinia'

export const useStore = defineStore('main', {
    state: () => ({
        localStoreLocation:[],
        localStoreWalk:[],
        activeLocation: {},
        activePage:null,
        activeTitle:null,
        activeWalk:{},
        previousPage:null,
        previousLocation:null,
        previousWalk:null,
        gameActive:false,
        questionLocation : null,
        questions : [],
        answer : null
    }),
    getters: {
        getLocalStoreLocation: (state) => state.localStoreLocation,
        getLocalStoreWalk: (state) => state.localStoreWalk,
        getActiveLocation: (state) => state.activeLocation,
        getActivePage: (state) => state.activePage,
        getActiveTitle: (state) => state.activeTitle,
        getActiveWalk: (state) => state.activeWalk,
        getPreviousPage: (state) => state.previousPage,
        getPreviousLocation: (state) => state.previousLocation,
        getPreviousWalk: (state) => state.previousWalk,
        getGameState: (state) => state.gameActive,
        getQuestionLocation: (state) => state.questionLocation,
        getQuestions: (state) => state.questions,
        getAnswer: (state) => state.answer
    },
    actions: {
        addLocationToStore(props){
            this.localStoreLocation.push(props)
        },
        addWalkToStore(props){
            this.localStoreWalk.push(props)
        },
        setActiveLocation(props){
            this.activeLocation=props
        },
        setActivePage(props){
            this.activePage=props
        },
        setActiveTitle(props){
            if(props=="VisiteLibre"){
                props="Visite Libre"
            }
            if(props=="Carnet"){
                props="Carnet de visite"
            }
            this.activeTitle=props
        },
        setActiveWalk(props){
            this.activeWalk=props
        },
        deleteLocationFromStore(props){
            this.localStoreLocation=this.localStoreLocation.filter((item) => item.name !== props.name)
        },
        deleteWalkFromStore(props){
            this.localStoreWalk=this.localStoreWalk.filter((item) => item.name !== props.name)
        },
        setPreviousPage(props){
            this.previousPage=props
        },
        setPreviousLocation(props){
            this.previousLocation=props
        },
        setPreviousWalk(props){
            this.previousWalk=props
        },
        setGameState(props){
            this.gameActive=props
        },
        setQuestionLocation(props){
            this.questionLocation=props
        },
        addQuestions(props){
            this.questions.push(props)
        },
        deleteQuestions(props){
            this.questions=this.questions.filter((item) => item.id !== props.id)
        },
        setAnswer(props){
            this.answer=props
        },
    }
})
