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
    * Assignment: You manually assign them inside the constructor body (this.name = name).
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

/* 
    Another important thing about the class in tS is that, you can't leave any variable whether readonly, private, public 
    unintiallized:-

    Java does it for you: In a Java class, writing String name; is perfectly fine.
     Java automatically assigns it a default value of null behind the scenes.
     TypeScript makes you do it: In a TypeScript class, writing name: string; will throw a compiler error unless
     you explicitly give it a value like = "Rehaan", assign it in a constructor, or use the optional ? modifier.
     Why TypeScript is So Strict About This
     TypeScript enforces this rule (called strictNullChecks or strictPropertyInitialization) because a missing value in 
     JavaScript usually results in undefined. Running methods on undefined variables causes the famous, 
     app-crashing error: Cannot read properties of undefined
*/
//Syntax: 1
/*
    Interesting thing about Syntax 1 for declaring the class, you must always have a constructor
    defined for the variables declared in the class, if you just list down the variables with defined type, ts
    will throw error fro not intiallising them
*/
class User 
{
    name: string
    age: number
    readonly city: string = "Patiala"
    constructor(name:string, age: number)
    {
        this.name=name,
        this.age=age
    }
}
const mobileUser = new User("Rehaan", 22)

// Syntax: 2
class User77
{
    private city :string="Patiala"
    constructor(public name: string, public email:string){}
}

/*
        [For Syntax:2 the tS in the background initiallises the ]
     TypeScript does not automatically do -> this.name=name or this.email=email in the background unless
      you use a parameter property keyword (like public, private, or protected)
      .When you do not put a keyword in front of name or , TypeScript treats it as a temporary constructor parameter,
       not a permanent class property.
*/

export{}//<-This is something that ensure that, .ts file does not give squiggly lines after you generate a .js file out of it
/*
    Some properties that typscript and Java have in common and some very important points to be kept in mind

    1.Abstract class and Interface
      For the interface there is a explaination in the interface file, but in short in java interface is reatined thus
      you could store the variables there, but they ar stored as public static
      
      But in js, there is no nativerly interface, thus when file is compiled from ts to js, interfaces gets
      deleted this is known as Type Erasing and thus it does not allow you to store any variables as public,private/protected
      and thus it is just for structure defining

    2. Multiple Implementation/InheritanceJava: A class can only extends one abstract class, but it can implements
       multiple interfaces.
       
       TypeScript: Exactly the same rule applies. A class can only extend a single parent class, but it can implement an
       infinite number of interfaces.
*/

/*
                            ------The super() call logic---------
                            ### 1. What `super()` is NOT
* It is **not** a verification check to confirm the existence of a parent class.
* It is **not** a conditional guard statement.

                            ### 2. What `super()` ACTUALLY is
* It is the **instantiation engine** for the base class layer.
* In modern JavaScript/TypeScript runtimes, memory for a child object is allocated from the top down.
*  The base object structure must be materialized in RAM via `super()` before child-specific modifications can occur.

                        ### 3. The Structural Analogy (Base App vs. Plugin)
* **Parent Class = Core Application Frame.** (Provides the primary runtime environment and foundational configuration).
* **Child Class = Feature Plugin.** (Appends highly specialized behaviors to the core frame).
* **`super()` = The Execution Switch.** (Powers up the core framework so the plugin has a valid memory canvas to attach its features to).
                        ### 4. Key Rules
* **Auto-Forwarding:** When a child class omits a constructor, the compiler injects an automatic `super(...args)` call.
                         It forces the instantiation setup to strictly match the parent's constructor footprint.
* **Structural Layering:** The parent properties and methods form the internal layer of the final object,
                          while the child's unique methods append directly to the outer surface.
                        ### 5. Execution Flow
1. Developer runs `new Child(param1, param2)`
2. Under the hood, the runtime runs `Parent.constructor(param1, param2)` first.
3. The instance memory layout allocates space for parent variables.
4. The instance inherits the parent methods, along with the newly defined child methods.
   
                                     Two casses arises 
    1.A child class with no constructor

    2.A child clas with a constructor

*/ 
class BaseAPIcall
{
    constructor(protected baseurl: string, public timeout: number){}
    whoMadeTheCall(userid:string) {} //returns the Json file

}

class UserDeatils extends BaseAPIcall{
    //No constructor for this child class
    fetchUser(json:object) {
        return this.baseurl;
    }
}