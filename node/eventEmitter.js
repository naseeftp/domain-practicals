class evenEmitter{
    constructor()
    {
        this.events={}
    }
    on(eventname,listener){
        if(!this.events[eventname])
        {
            this.events[eventname]=[]
        }
        this.events[eventname].push(listener)
    }
    emitter(eventname,...args){
        if(!this.events[eventname]){
            return 'there is no event'
        }
       this.events[eventname].forEach((listener)=>{
        listener(...args)
       })

    }
   off(eventname,listener){
        if(!this.events[eventname]){
            return
        }
        this.events[eventname]=this.events[eventname].filter((value)=>
            value!=listener
        )
   }
}

function sendHi(name){
    console.log(`hi welcome ${name}`)
}
const emitter=new evenEmitter()
emitter.on('greet',sendHi)
emitter.on('calculation',(a,b)=>{
    const result=a+b
    console.log(`the sum of the input of ${a} and ${b} is ${result}`)
})




emitter.emitter('greet','naseef')
emitter.emitter('greet','sarah')
emitter.emitter('calculation',10,11)
emitter.off('greet',sendHi)
emitter.emitter('greet','shahana')