class Cat{
    constructor(name){
        this.name=name;
        this.legs=4;
    }
speak(){
    console.log(`${this.name} makes a noise`);

}
move(){
    console.log(`The cat is moving with ${this.legs} legs`);
}
}
let kaalu=new Cat("Kaalu");
kaalu.speak();
kaalu.move();   
class Lion extends Cat{
    constructor(name,color){
        super(name);
        this.color=color;
    }
    eat(){
        console.log(`${this.name}  of ${this.color} color is eating meat`);
    }
    speak(){
        console.log(`${this.name} roars`);
    }
}
let simba=new Lion("Simba","golden");
simba.move();
simba.speak();
simba.eat();
simba.legs=3;
class MathUtils{
    static add(a,b){
        return a+b;
    }
}
console.log("Sum : ",MathUtils.add(5,10));