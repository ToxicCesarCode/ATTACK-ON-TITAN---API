const inst = Vue.createApp({

    data(){
    return{
        lista:[],
        buscar:"",
        seleccionado:null
        }
    },
computed:{
    filtrados(){
        return this.lista.filter(p => p.name.toLowerCase().includes(this.buscar.toLowerCase()))
        },

    porcentaje(){
        return Math.round(this.filtrados.length / this.lista.length * 100)
        }
},

methods:{

    cargar(){
        axios.get("https://api.attackontitanapi.com/characters").then(r=>{this.lista = r.data.results.slice(0,12)})
    },
    
    ver(p){
        this.seleccionado = p
    },

    borrar(id){
        this.lista = this.lista.filter(p=>p.id!=id)
    }
},
    mounted(){
    this.cargar()
    }
}).mount("#app")