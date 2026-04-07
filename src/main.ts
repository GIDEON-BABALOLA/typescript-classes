class Coder {
    secondLang!: string // This means we are not going to initialize this right away
    constructor(
        public readonly name: string,
        public music: string,
        private age: number, // age can only be accessed within the class
        protected lang: string = "TypeScript" // lang can be accessed inside of the class and inside of derived classes or subclasses
    ) {
        this.name = name
        this.music = music
        this.age = age
        this.lang = lang
    }
       public getAge() {
         return `Hello I'm ${this.age}`
       }
}

const Dave = new Coder("Dave", "Rock", 42)
console.log(Dave)

class WebDev extends Coder {
    constructor(
        public computer: string,
        name: string,
        music: string,
        age: number
    ){
       super(name, music, age)
       this.computer = computer
    }
    public getLang() {
        return `I write ${this.lang}`
    }
}

const Sara = new WebDev("Mac", "Sarah", "Lofi", 25)
console.log(Sara.getLang())



/////////////////////////////////////////////////////////////////////

interface Musician {
    name: string,
    instrument: string,
    play(action: string): string
}
// const Instrument: Musician = {
//     name: "Drum",
//     instrument: "Drun",
//     play: (string) => string
// }
// console.log(Instrument.play("drum"))

class Guitarist implements Musician {
    name: string
    instrument: string
    play(action: string){
        return `${this.name} ${action} the ${this.instrument}`
    }
    constructor(name: string, instrument: string){
      this.name = name
      this.instrument = instrument    
    }
}

const Page = new Guitarist("Jimmy", "guitar")
console.log(Page.play("strums"))


//////////////////////////////////////////////////////////////////////

class Peeps {
    static count: number = 0
    // STATIC does not refer to any instantiation of the class, it only refers to the class itself
    static getCount(): number {
        return Peeps.count
    }
    public id: number
    constructor(public name: string){
        this.name = name
        this.id = ++Peeps.count // For every new time this class is been initiated, it will be one plus the old value
    }
}
const John = new Peeps("John")
const Steve = new Peeps("Steve")
const Amy = new Peeps("Amy")
console.log(Amy.id)
console.log(Peeps.count) // I can access count from Peeps directly because it is static

class Bands {
    private dataState: string[]
    constructor(){
        this.dataState = []
    }
    public get data(): string[] {
        return this.dataState
    }

    public set data(value: string[]) {
        if(Array.isArray(value) && value.every(el => typeof el === "string")){
          // setters do no return a value  // return this.dataState = value
            this.dataState = value
            return
        } else{
            throw new Error("Param is not an array of strings")
        }
    }
}

const MyBands = new Bands()
MyBands.data = ["Neil Young", "Led Zep"]
console.log(MyBands.data)
MyBands.data = [...MyBands.data, "ZZ Top"]
console.log(MyBands.data)
MyBands.data = ["Van Halen"]