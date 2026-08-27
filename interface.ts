/*
    Features of Interface are as follows:
        (i) You can declare as many interfaces with same names as you want, 
            in case one User interface already exist and you want to try and add some new features, you can do so, by 
            creating another USer interface
        (ii) You can use keyword "extends" that extends the property of parent interfaace  to child interface
        (iii) Also one more cool thing here is that, in Java you used extends only once as JAva has one-to-one, but here in 
                typescript we have many to many, we can extends from mulitple interface

    Very Very important difference betweeen the interface of a JAVA and the interface of the JavaScript
        " Java retains the interface and its variables, allowing access via the interface name"
              "However, Java files do get compiled"
              
        Because TypeScript compiles down to standard JavaScript, and JavaScript has no native concept of an interface,
         the compiler completely strips them away during build time (this is called Type Erasure).
         If TypeScript allowed you to store values inside an interface, those values would be deleted during compilation,
          causing your running JavaScript application to crash. 
          Therefore, TypeScript interfaces are strictly limited to structure designing (type checking) at compile time.

*/  
interface User {
    readonly dbID: string, 
    emailID: string,
    googlepayID?: string,
    getCoupon: (couponid:string) => number
}

interface User {
    getinstaID: string
}
let Rehaan: User = {dbID: "db777", emailID: "rehaanmakhija@gmail.com", getCoupon:() => {
    return 234
}, getinstaID: "rehaan278"
}
interface Admin
{
    totalAwsServices: number
}
interface SuperUser extends User, Admin 
{
    totalActiveUSer: number
}
/*
    The below error states that, Qnopy declared as SuperUser has all the methods to acces
    from USer or Admin and also SuperUSer itslef has its own additional methods
*/
const Qnopy: SuperUser = 
{
    
}


//--------------------------------------------------------------------------------------//
/*
  The loophole, if you declare a varibale here it was boring with a type as Dimensions
  then TS will give you eroor  of passing any other varible or fucntion into it, basically 
  it restricts you to desgin your variable according to the Dimension interface itself
  
  But

  Here we are passing the varible which has structure similar to Dimension into the function
  calculation which expects input of structure similar as Dimensions, and the function is desinged to calculate based on length and breadth

  But

  If you declare the variable with same variables as that of Dimensions, you can pass more
  variables or function into it and still it won't throw eroor

  Basically it defeats the purpose of ensuring the the input going into the function
  is fixed even the function accepts the input as a type of Dimensions
*/
interface Dimensions {
    length:number,
    width:number
}

let boring: Dimensions = {
    length: 12,
    width:13,
    height:14
}
let tunnel = {
    length: 12,
    width:13,
    height:14
}
function calculation(x:Dimensions | "auto") {
    console.log(`Even a varibale with methods same as Dimension interface gto passed`)
}
calculation(tunnel)
//---------------------------------------------------------------------------------------//