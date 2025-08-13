
abstract class Person {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    public displayInfo(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    private id: string;

    constructor(name: string, id: string) {
        super(name);
        this.id = id;
    }

    public override displayInfo(): void {
        console.log(`Student ID: ${this.id}`);
        console.log(`Student Name: ${this.name}`);
    }
}

class Teacher extends Person {
    private subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    public override displayInfo(): void {
        console.log(`Teacher Name: ${this.name}`);
        console.log(`Subject: ${this.subject}`);
    }
}

// Chạy thử
const people: Person[] = [
    new Student("Alice", "SV001"),
    new Teacher("Mr. Bob", "Mathematics")
];

for (const person of people) {
    person.displayInfo();
    console.log("---");
}
