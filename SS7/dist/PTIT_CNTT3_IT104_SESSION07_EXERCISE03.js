class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Name: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("gâu gâu");
    }
}
// Chạy thử
const animals = [
    new Cat("Tom"),
    new Dog("Buddy")
];
for (const animal of animals) {
    animal.printName();
    animal.makeNoise();
    console.log("---");
}
