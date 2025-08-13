
abstract class Animal {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public abstract makeNoise(): void;

    public printName(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    public makeNoise(): void {
        console.log("gâu gâu");
    }
}

// Chạy thử
const animals: Animal[] = [
    new Cat("Tom"),
    new Dog("Buddy")
];

for (const animal of animals) {
    animal.printName();
    animal.makeNoise();
    console.log("---");
}
