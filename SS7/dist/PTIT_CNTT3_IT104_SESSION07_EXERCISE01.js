class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Phone: ${this.phone}`);
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        super.printInfo();
        console.log(`Team Size: ${this.teamSize}`);
    }
}
// Chạy thử
const e1 = new Employee("Alice", "TechCorp", "0123456789");
const m1 = new Manager("Bob", "TechCorp", "0987654321", 5);
console.log("--- Employee Info ---");
e1.printInfo();
console.log("\n--- Manager Info ---");
m1.printInfo();
