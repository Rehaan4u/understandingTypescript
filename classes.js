"use strict";
/*
    In the TS, there are certain things you should keep in mind
        (i) Whatever variables the constructor of class is going to need has to be
            declared with its type priorily, like here there are name, string, city
       (ii) you can use readonly and public, private modifiers
 */
/*
    Syntax 1: Standard InitializationIn this traditional approach, you explicitly split the process into three separate parts:
    Declaration: You declare properties at the top (name: string).
    Acceptance: You accept parameters in the constructor argument list (name: string).
    Assignment: You manually assign them inside the constructor body (this.name = name).
    (Note: In your first example, you used a comma , between the assignments inside the constructor. While TypeScript technically
    compiles this as a comma operator, you should use semicolons ; or new lines for proper formatting:
    this.name = name; this.age = age;)
    
    Syntax 2: Parameter Properties (Shorthand)
    The second example uses a brilliant TypeScript feature called Parameter Properties.By adding an accessibility modifier
    like public, private, or protected directly to the constructor arguments, TypeScript automatically does three things
    for you at once:
    It declares the property on the class.
    It accepts the argument in the constructor.
    It automatically assigns the value (this.name = name) behind the scenes.
   
    Because TypeScript handles all the declaration and assignment automatically, the body of your constructor {} can
    remain completely empty!
 */
//Syntax: 1
class User {
    name;
    age;
    city = "Patiala";
    constructor(name, age) {
        this.name = name,
            this.age = age;
    }
}
const mobileUser = new User("Rehaan", 22);
// Syntax: 2
class User77 {
    name;
    email;
    city = "Patiala";
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
}
