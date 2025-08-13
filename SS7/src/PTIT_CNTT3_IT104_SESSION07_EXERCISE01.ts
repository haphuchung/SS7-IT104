
class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public printInfo(): void {
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Phone: ${this.phone}`);
    }
}

class Manager extends Employee {
    private teamSize: number;

    constructor(name: string, company: string, phone: string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    public override printInfo(): void {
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
