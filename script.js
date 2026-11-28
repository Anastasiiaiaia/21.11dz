//class Person {
//    constructor(firstName, lastName) {
//        this.firstName = firstName;
//        this.lastName = lastName;
//    }
//    get fullName() {
//        return this.firstName + " " + this.lastName;
//    }
//    set fullName(value) {
//        let parts = value.split(" ");
//        this.firstName = parts[0];
//        this.lastName = parts[1];
//    }
//}
//let person = new Person("John", "Brown");
//console.log(person);
//person.fullName = "John Smith";
//console.log(person);
//
////2
//class BackAccount {
//    #balance;
//    constructor(balance) {
//        this.#balance = balance;
//    }
//    deposit(amount) {
//        if(amount > 0) {
//            this.#balance += amount;
//        }
//        else {
//            throw new RangeError("Amount should be more than 0");
//        }
//    }
//    withdraw(amount) {
//        if(amount > 0 && this.#balance >= amount) {
//            this.#balance -= amount;
//        }
//        else {
//            throw new RangeError("Not enough money");
//        }
//    }
//    getBalance() {
//        return this.#balance;
//    }
//}
//
//let account = new BackAccount(2500);
//account.deposit(500);
//account.withdraw(600);
//console.log(account.getBalance());
//account.withdraw(10000);
//console.log(account.getBalance());

//3
class User {
    static count = 1;
    constructor(username) {
        this.username = username;
        this.id = User.count++;
    }
    getInfo() {
        return this.username + " " + this.id;
    }
}
let user = new User("Alex");
let user2 = new User("Bob");
let user3 = new User("Anna");
console.log(user.getInfo());
console.log(user2.getInfo());
console.log(user3.getInfo());

//4
class Shape {
    constructor() {
    if (new.target === Shape) {
        throw new Error("Can't create a shape object");
    }
}
    getArea() {
        throw new Error("getArea() must be implemented");
    }
}
class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius * this.radius;
    }
}
class Rectangle extends Shape {
    constructor(a, b) {
        super();
        this.a = a;
        this.b = b;
    }
    getArea() {
        return this.a * this.b;
    }
}
class Triangle extends Shape {
    constructor(a, b, angle) {
        super();
        this.a = a;
        this.b = b;
        this.angle = angle;
    }
    getArea() {
        return 1/2 * this.a * this.b * Math.sin(this.angle * Math.PI / 180);
    }
}
let circle = new Circle(4);
let rectangle = new Rectangle(5, 7);
let triangle = new Triangle(4, 6, 60);
console.log(circle.getArea());
console.log(rectangle.getArea());
console.log(triangle.getArea());