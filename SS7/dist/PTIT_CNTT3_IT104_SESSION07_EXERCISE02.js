// Bài tập: Kế thừa, protected, private trong TypeScript
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
    }
    speedUp(amount) {
        this.speed += amount;
    }
    showSpeed() {
        console.log(`Current Speed: ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Speed: ${this.speed} km/h`);
        console.log(`ID: ${this.id}`);
        console.log(`Gear: ${this.gear}`);
    }
}
// Chạy thử
const myBike = new Bicycle("Mountain Bike", 20, "B123", 6);
myBike.showInfo();
myBike.speedUp(5);
myBike.showSpeed();
myBike.slowDown(10);
myBike.showSpeed();
