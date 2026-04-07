// 1. The Library Book
// A library needs to track books. Create a class called Book with the following properties in the constructor: title (string), author (string), and pages (number). Create an instance called myBook with any values you like and console.log it.
class Book {
    constructor(
        public title: string,
        public author: string,
        public pages: number
    ){
        this.title = title
        this.author = author
        this.pages = pages
    }
}
const firstBook = new Book("Further Mathematics Project", "Gideon Babalola", 10)
console.log(firstBook)

// 2. The Bank Account
// Create a class called BankAccount. The owner should be public and readonly (can't be changed after creation). The balance should be private (only accessible inside the class). Add a method called getBalance() that returns the balance. Create an account for "John" with a balance of 5000 and call getBalance()
class BankAccount {
    constructor(
        public readonly owner: string,
        private balance: number
    ){
        this.owner = owner,
        this.balance = balance
    }
    public getBalance(): number {
        return this.balance
    }
}
const John = new BankAccount("John", 5000);
console.log(John.getBalance())

// 3. The Student
// Create a class called Student with a constructor that takes name (public), age (private), and grade (protected) with a default value of "JSS1". Add a method getInfo() that returns "My name is [name] and I am in [grade]". Create a student and call the method.
class Student {
    constructor(
        public name: string,
        private age: number,
        protected grade: string = "JSS1"
    ){
        this.name = name
        this.age = age
        this.grade = grade
    }
    public getInfo(): string{
     return `My name is ${this.name} and I am in ${this.grade}.`
    }
}
const firstStudent = new Student("Paul", 19)
console.log(firstStudent.getInfo())

// 4. The Car
// Create a class Car with brand, model, and year as constructor properties. Add a method describe() that returns "This is a [year] [brand] [model]". Create two different cars and log their descriptions.

class Car {
    constructor(
        public brand: string,
        public model: string,
        public year: number

    ){
     this.brand = brand
     this.model = model
     this.year = year
    }
   public describe(): string {
    return `This is a ${this.year} ${this.brand} ${this.model}`
   }
}
const firstCar = new Car("Toyota", "Corolla", 2020);
const secondCar = new Car("Tesla", "Model S", 2020);
console.log(firstCar.describe())
console.log(secondCar.describe())

// 5. The Animal
// Create a class Animal with a property sound!: string that is declared but not initialized in the constructor. The constructor should only take name (public). After creating an instance, manually set the sound property and log both the name and sound.
 class Animal {
    sound!: string
    constructor(
    public name: string
    ){
    this.name = name
    // this.sound = "Mehhh"
    }
 }
 const firstAnimal = new Animal("Goat")
 firstAnimal.sound = "Mehhh"
 console.log(firstAnimal.name, firstAnimal.sound)

//  6. The Rectangle
// Create a class Rectangle with width and height as constructor properties. Add two methods: area() which returns width × height, and perimeter() which returns 2 × (width + height). Create a rectangle of width 10 and height 5 and log both results.
class Rectangle {
    constructor(
        public width: number,
        public height: number
    ){
      this.width = width
      this.height = height
    }
    public area(): number{
     return this.width * this.height
    }
    public perimeter(): number{
     return 2 * (this.width + this.height)
    }
}
const firstRectangle = new Rectangle(10, 5)
console.log(firstRectangle.area())
console.log(firstRectangle.perimeter())

// 7. The Musician Interface
// Create an interface called Vehicle with: brand (string), speed (number), and a method move(action: string): string. Then create a class Car that implements this interface. The move method should return "The [brand] is [action] at [speed]km/h". Create an instance and call move("racing").
interface Vehicle {
    brand: string
    speed: number
    move(action: string): string
}
class NewCar implements Vehicle {
    brand: string
    speed: number
    move(action: string){
        return `The ${this.brand} is ${action} at ${this.speed}km/h`
    }
    constructor(brand: string, speed: number){
      this.brand = brand,
      this.speed = speed
    }
}
const firstNewCar = new NewCar("Tesla", 50);
console.log(firstNewCar.move("racing"))

// 8. The Employee & Manager
// Create a base class Employee with name (public), salary (private), and department (protected). Add a method getSalary() that returns the salary.
// Then create a class Manager that extends Employee and adds a teamSize (public) property. Add a method getTeamInfo() that returns "[name] manages [teamSize] people in the [department] department". Create a manager and call both methods.
class Employee {
    constructor(
        public name: string,
        private salary: number,
        protected department: string
    ){
    this.name = name
    this.salary = salary
    this.department = department
    }
    public getSalary(): number {
        return this.salary
    }
}
class Manager extends Employee {
    constructor(
        public teamSize: number,
        name: string,
        salary: number,
        department: string
    ){
        super(name, salary, department)
        this.teamSize = teamSize
    }
    public getTeamInfo(): string {
        return `${this.name} manages ${this.teamSize} people in ${this.department} department`
    }
}
const firstManager = new Manager(40, "Jake", 5000, "Computer Science")
console.log(firstManager.getSalary())
console.log(firstManager.getTeamInfo())

// 9. The Hospital
// Create a class Person with name and age as constructor properties. Extend it with a Doctor class that adds specialty. The Doctor class should have a method introduce() that returns "I am Dr. [name], aged [age], specializing in [specialty]". Create a doctor and call introduce().
class Person {
    constructor(
        public name: string,
        public age: number
    ){
      this.age = age
      this.name = name
    }
}
class Doctor extends Person {
    constructor(
     public speciality: string,
     name: string,
     age: number
    ){
    super(name, age)
    this.speciality = speciality
    }
    public introduce(): string {
        return `I am Dr. ${this.name}, aged ${this.age}, specializing in ${this.speciality}`
    }
}
const firstDoctor = new Doctor("Pediatrics", "David", 45);
console.log(firstDoctor.introduce())

// 10. The School System
// Create a base class Staff with name (public) and staffId (protected). Extend it with a Teacher class that adds subject. Override (add a new) method getRole() in Teacher that returns "Teacher [name] (ID: [staffId]) teaches [subject]". Create a teacher and log their role.
class Staff {
    constructor(
        public name: string,
        protected staffId: string
    ){
     this.name = name
     this.staffId = staffId
    }
}
class Teacher extends Staff {
    constructor(
        public subject: string,
        name: string,
        staffId: string
    ){
    super(name, staffId)
    this.subject = subject 
    }
    public getRole(): string {
        return `Teacher ${this.name} (ID: ${this.staffId}) teaches ${this.subject}`
    }
}
const firstTeacher = new Teacher("Biology", "Mayowa", "1123")
console.log(firstTeacher.getRole())

// 11. The Phone
// Create an interface called SmartDevice with: brand (string), batteryLevel (number), and a method charge(amount: number): string. Create a class Phone that implements this interface. The charge method should return "[brand] charged to [batteryLevel + amount]%". Test it.
interface SmartDevice {
    brand: string
    batteryLevel: number
    charge(amount: number): string
}
class Phone implements SmartDevice {
    brand: string
    batteryLevel: number
    charge(amount: number): string {
    return `${this.brand} charged to [${this.batteryLevel + amount}]%. Test it.`
    }
    constructor(
     brand: string,
     batteryLevel: number
    ){
    this.batteryLevel = batteryLevel
    this.brand = brand
    }
}
const firstPhone = new Phone("Tecno", 50)
console.log(firstPhone.charge(10))

// 12. The Hostel
// Create a class Hostel with a private rooms: string[] initialized as an empty array in the constructor. Add:

// A getter availableRooms that returns the array
// A setter availableRooms that only accepts an array of strings, and throws an error if not

// Add rooms ["Room 101", "Room 102"], then add "Room 103" using the spread operator, just like the Bands example. Log the final list.

class Hostel {
    private rooms: string[]
    constructor()
    {
     this.rooms = []
    }
    public get availableRooms(): string[]{
         return this.rooms
    }
    public set availableRooms( value: string[] ){
        if(Array.isArray(value) && value.every(el =>  typeof(el) == "string")){
            this.rooms = value
            return;
        }
        else{
            throw new Error("Pls Submit An Array of Rooms")
        }
    }
}
const firstHostel = new Hostel()
firstHostel.availableRooms = ["Room 101", "Room 102"]
console.log(firstHostel.availableRooms)
firstHostel.availableRooms = [...firstHostel.availableRooms, "Room 103"]
console.log(firstHostel.availableRooms)

// 13. The Voting System
// Create a class Candidate with a static property totalVotes starting at 0, and a static method getTotalVotes() that returns it. Each candidate has a public name and a public votes property starting at 0. Add a method vote() that increases both the candidate's votes and totalVotes by 1. Create two candidates, vote for each a few times, and log each candidate's votes and the total.

class Candidate {
    static totalVotes: number = 0;
    static getTotalVotes(): number {
        return Candidate.totalVotes
    }
    public votes: number = 0
    constructor(
        public name: string,
    ){
     this.name = name
    }
    public vote() {
    this.votes = ++this.votes
    Candidate.totalVotes = ++Candidate.totalVotes
    }
}
const firstVoter = new Candidate("David")
const secondVoter = new Candidate("Gideon")
firstVoter.vote();
firstVoter.vote();
firstVoter.vote();
firstVoter.vote();
firstVoter.vote();
secondVoter.vote();
secondVoter.vote();
secondVoter.vote();
console.log(firstVoter.votes, secondVoter.votes)
console.log(Candidate.totalVotes, Candidate.getTotalVotes())

// 14. The University
// Create a base class Student with name (public), age (private), and faculty (protected). Add a method getAge() that returns the age.
// Extend with PostgraduateStudent that adds researchTopic. Add a method getResearch() that returns "[name] is researching [researchTopic] in the [faculty] faculty". Make sure getAge() still works on the postgraduate student.

class Studente {
constructor(
    public name: string,
    private age: number,
    protected faculty: string
){
 this.name = name
 this.age = age
 this.faculty = faculty
}
public getAge(): number {
    return this.age
}
}
class PostgraduateStudent extends Studente {
    constructor(
        public researchTopic: string,
        name: string, 
        age: number, 
        faculty: string
    ){
    super(name, age, faculty)
    this.researchTopic = researchTopic
    }
    public getResearch(): string {
      return `${this.name} is researching ${this.researchTopic} in the ${this.faculty} faculty`
    }
}
const firstPostGraduateStudent = new PostgraduateStudent("Quantitative Finance", "Gideon Babalola", 20, "Computer Science")
console.log(firstPostGraduateStudent.getAge(), firstPostGraduateStudent.getResearch());

// 15. The Bank System
// Create a class BankAccount with:

// owner (public readonly)
// balance (private)
// static totalAccounts starting at 0
// static getTotalAccounts() method
// Each new account should auto-increment totalAccounts
// A getter currentBalance that returns the balance
// A setter currentBalance that throws an error if the value is negative

// Create 3 accounts, set balances using the setter, and log each balance and the total number of accounts.

class BankAccounte {
  static totalAccounts: number = 0
  static getTotalAccunts(): number{
    return BankAccounte.totalAccounts
  }
  constructor(
   public readonly owner: string,
   private balance: number = 0
){
    this.owner = owner
    this.balance = balance
    BankAccounte.totalAccounts = ++BankAccounte.totalAccounts

}
public get currentBalance(): number{
    return this.balance
}
public set currentBalance(value: number){
   if(Math.sign(value) !== -1){
   this.balance = value
   }else{
   throw new Error("The balance you entered is neative")
   }
}
}
const firstBankAccount = new BankAccounte("David")
const secondBankAccount = new BankAccounte("Jake")
const thirdBankAccount = new BankAccounte("Paul")
firstBankAccount.currentBalance = 50
secondBankAccount.currentBalance = 60
thirdBankAccount.currentBalance = 70
console.log(firstBankAccount.currentBalance, secondBankAccount.currentBalance, thirdBankAccount.currentBalance)
console.log(BankAccounte.totalAccounts)

// 16. The E-commerce Shop
// Create an interface called Product with name, price, and a method discount(percent: number): string.
// Create a class ElectronicsProduct that implements the interface and has an extra property warrantyYears. The discount method should return "[name] now costs ₦[price after discount] with [warrantyYears] year warranty". Test it with a 20% discount.

interface Product {
    name: string
    price: number
    discount(percent: number): string
}
class ElectronicsProduct implements Product {
    name: string
    price: number
    discount(percent: number): string {
        return `${this.name} now costs ₦${(percent / 100 ) * this.price } with ${this.warrantyYears} year warranty`
    }
    constructor(
        public warrantyYears: number,
        name: string,
        price: number
     ){
      this.warrantyYears = warrantyYears
      this.name = name
      this.price = price
    }
}
const newElectronicProduct = new ElectronicsProduct(5, "Phone", 100)
console.log(newElectronicProduct.discount(20))

// 17. The Hospital Management
// Create a base class MedicalStaff with name (public), staffId (protected), and specialization (protected).
// Extend with two classes:

// Doctor → adds patients: string[], a method addPatient(name: string) that pushes to the array, and getPatients() that returns the list
// Nurse → adds ward (public) and a method getInfo() returning "Nurse [name] works in [ward] ward"

// Create one doctor, add 3 patients, and log them. Create one nurse and call getInfo().
 class MedicalStaff {
    constructor(
        public name: string,
        protected staffId: number,
        protected specialization: string
    ){
     this.name = name
     this.staffId = staffId
     this.specialization = specialization
    }
 }
 class DoctorStaff extends MedicalStaff {
    constructor(
        public patients: string[],
        name: string,
        staffId: number,
        specialization: string
    ){
     super(name, staffId, specialization)
     this.patients = patients
    }
    public addPatient(name: string){
      this.patients.push(name)
    }
    public getPatients(): string[]{
        return this.patients
    }
 }
 class NurseStaff extends MedicalStaff {
     constructor(
     public ward: string,
     name: string,
     staffId: number,
     specialization: string
     ){
     super(name, staffId, specialization)
     this.ward = ward
     }
     public getInfo(): string {
        return `Nurse ${this.name} works in ${this.ward} ward`
     }
 }
 const newDoctorStaff = new DoctorStaff([], "Jake", 123, "gynaecology");
 newDoctorStaff.addPatient("great")
 newDoctorStaff.addPatient("mercy")
 newDoctorStaff.addPatient("praise")
 console.log(newDoctorStaff)
 const newNurseStaff = new NurseStaff("Accident and Emergency", "Funmilola", 234, "paediatrics")
 console.log(newNurseStaff.getInfo())

//  18. The Social Media App
// Create a class User with:

// username (public readonly)
// followers (private) starting at 0
// static totalUsers starting at 0, auto-incremented per new user
// A getter followerCount that returns followers
// A method gainFollower() that increases followers by 1
// A method introduce() returning "I am @[username] with [followers] followers"

// Extend with VerifiedUser that adds badge (public) and overrides introduce() to include "✅ Verified - [badge]" at the end.
// Create 2 regular users and 1 verified user. Gain some followers, log their intros and the total user count.

class User {
    static totalUsers: number = 0
    constructor(
        public readonly username: string,
        private followers: number = 0
    ){
      this.username = username
      User.totalUsers = ++User.totalUsers
    }
    public get followerCount(): number{
       return this.followers
    }
    public gainFollower(){
        this.followers = ++this.followers
    }
    public introduce(): string {
        return `I am @${this.username} with ${this.followers} followers`
    }
}
class VerifiedUser extends User {
    constructor(
        public badge: boolean,
        username: string,
        followers: number
    ){
    super(username, followers)
    this.badge = badge
    }
    public introduce(): string {
        return `I am @${this.username} with ${this.followerCount} followers ${this.badge ? "✅" : ""}`
    }
}
const firstNotVerifiedUser = new VerifiedUser(false, "dave", 10);
const secondNotVerifiedUser = new VerifiedUser(false, "jake", 10);
const thirdVerifiedUser = new VerifiedUser(true, "paul", 10);
firstNotVerifiedUser.gainFollower()
firstNotVerifiedUser.gainFollower()
firstNotVerifiedUser.gainFollower()
secondNotVerifiedUser.gainFollower()
secondNotVerifiedUser.gainFollower()
secondNotVerifiedUser.gainFollower()

thirdVerifiedUser.gainFollower()
thirdVerifiedUser.gainFollower()
thirdVerifiedUser.gainFollower()
thirdVerifiedUser.gainFollower()
thirdVerifiedUser.gainFollower()
thirdVerifiedUser.gainFollower()

console.log(firstNotVerifiedUser.introduce())
console.log(secondNotVerifiedUser.introduce())
console.log(thirdVerifiedUser.introduce())
console.log(User.totalUsers)

// 19. The Inventory System
// Create an interface called Storable with itemName, quantity, and methods restock(amount: number): void and sell(amount: number): string.
// Create a class WarehouseItem that implements Storable with:

// itemName and quantity from the constructor
// private minStock: number = 10
// restock() adds to quantity
// sell() reduces quantity only if enough stock exists, otherwise returns "Insufficient stock for [itemName]"
// A getter stockStatus that returns "Low stock" if below minStock, otherwise "In stock"

// Test with a real scenario of restocking and selling.

interface Storable {
    itemName: string,
    quantity: number,
    restock(amount: number): void,
    sell(amount: number): string
}
class WarehouseItem implements Storable {
    itemName: string
    quantity: number
    restock(amount: number): void{
    this.quantity = this.quantity + amount
    }
    sell(amount: number): string {
        if(this.quantity > amount){
        this.quantity = this.quantity - amount
         return `${this.quantity}`
        } else{
        return `Insufficient stock for ${this.itemName}`
        }
    }
    private minStock: number = 10
    constructor(
        itemName: string,
        quantity: number
    ){
     this.itemName = itemName,
     this.quantity = quantity
    }
    public get stockStatus(): string {
      if(this.quantity < this.minStock){
        return `Low Stock`
      }else{
        return `In Stock`
      }
    }
}
const newWarehouseItem = new WarehouseItem("Toothpaste", 30)
newWarehouseItem.restock(20)
console.log(newWarehouseItem)
console.log(newWarehouseItem.sell(30))
console.log(newWarehouseItem)
console.log(newWarehouseItem.stockStatus)


// 20. The School Result System
// Create a base class Student with name (public), studentId (protected), and a private scores: number[] initialized empty.
// Add:

// addScore(score: number) method that pushes to scores only if between 0–100, else throws an error
// A getter average that returns the average of all scores
// A getter grade that returns:

// "A" for 70+
// "B" for 60–69
// "C" for 50–59
// "F" for below 50



// Extend with UniversityStudent that adds department and a method getReport() returning "[name] from [department] — Average: [average], Grade: [grade]".
// Create a student, add 5 scores, and print their full report.

class Studenter {
constructor(
    public name: string,
    protected studentId: number,
    private scores: number[] = []
){
    this.name = name
    this.studentId = studentId
    this.scores = scores
}
public addScore(score: number){
    if( score >= 0 && score <= 100){
    this.scores.push(score)
    }else{
        throw new Error("Pls input a score between 0 and 100")
    }
}
public get average(): number {
    return ( (this.scores.reduce((accumulator, currentValue) => accumulator + currentValue, 0)) / this.scores.length );
}
public get grade(): string{
    if(this.average >= 70){
        return "A"
    }
    else if( this.average >=60 && this.average <= 69){
        return "B"
    }
    else if(this.average >= 50 && this.average <= 59){
        return "C"
    }
    else{
        return "F"
    }
}
}
class UniversityStudent extends Studenter {
    constructor(
        public department: string,
        name: string,
        studentId: number,
        scores: number[]
    ){
        super(name, studentId, scores)
        this.department = department
    }
    public getReport(): string {
        return `${this.name} from ${this.department} - Average: ${this.average}, Grade: ${this.grade}`
    }
}
const firstUniversityStudent = new UniversityStudent("Computer Science", "Jacob", 123, [90, 80, 60, 70, 100])
console.log(firstUniversityStudent)
console.log(firstUniversityStudent.getReport())