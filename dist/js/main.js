class Coder {
    constructor(name, music, age, // age can only be accessed within the class
    lang = "TypeScript" // lang can be accessed inside of the class and inside of derived classes or subclasses
    ) {
        this.name = name;
        this.music = music;
        this.age = age;
        this.lang = lang;
        this.name = name;
        this.music = music;
        this.age = age;
        this.lang = lang;
    }
    getAge() {
        return `Hello I'm ${this.age}`;
    }
}
const Dave = new Coder("Dave", "Rock", 42);
console.log(Dave);
class WebDev extends Coder {
    constructor(computer, name, music, age) {
        super(name, music, age);
        this.computer = computer;
        this.computer = computer;
    }
    getLang() {
        return `I write ${this.lang}`;
    }
}
const Sara = new WebDev("Mac", "Sarah", "Lofi", 25);
console.log(Sara.getLang());
// const Instrument: Musician = {
//     name: "Drum",
//     instrument: "Drun",
//     play: (string) => string
// }
// console.log(Instrument.play("drum"))
class Guitarist {
    play(action) {
        return `${this.name} ${action} the ${this.instrument}`;
    }
    constructor(name, instrument) {
        this.name = name;
        this.instrument = instrument;
    }
}
const Page = new Guitarist("Jimmy", "guitar");
console.log(Page.play("strums"));
//////////////////////////////////////////////////////////////////////
class Peeps {
    // STATIC does not refer to any instantiation of the class, it only refers to the class itself
    static getCount() {
        return Peeps.count;
    }
    constructor(name) {
        this.name = name;
        this.name = name;
        this.id = ++Peeps.count; // For every new time this class is been initiated, it will be one plus the old value
    }
}
Peeps.count = 0;
const John = new Peeps("John");
const Steve = new Peeps("Steve");
const Amy = new Peeps("Amy");
console.log(Amy.id);
console.log(Peeps.count); // I can access count from Peeps directly because it is static
class Bands {
    constructor() {
        this.dataState = [];
    }
    get data() {
        return this.dataState;
    }
    set data(value) {
        if (Array.isArray(value) && value.every(el => typeof el === "string")) {
            // setters do no return a value  // return this.dataState = value
            this.dataState = value;
            return;
        }
        else {
            throw new Error("Param is not an array of strings");
        }
    }
}
const MyBands = new Bands();
MyBands.data = ["Neil Young", "Led Zep"];
console.log(MyBands.data);
MyBands.data = [...MyBands.data, "ZZ Top"];
console.log(MyBands.data);
MyBands.data = ["Van Halen"];
export {};
//# sourceMappingURL=main.js.map