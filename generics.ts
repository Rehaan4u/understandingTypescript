/* Generics: consider it to be type variable who is assigned type at the type of function call
The best part of using Generics -> <T>/,<Type> is that, it ensure what ever data type you use as an input the output
type stays the same, it ensures type safety as in case of any, you can surely take any input but the output can also be any
Generic restrict the output type as input
*/

/*
    Why this is beautiful for developers:Interfaces are structurally flexible, but defensively safe.
    They are flexible because they allow a class instance, a type literal, or a JSON payload to pass through
    without needing to explicitly inherit from each other.They are defensive because if the incoming data completely 
    misses the mandatory core properties (username and email), the compiler spots the missing link and blocks execution immediately.
*/



interface User
{
    userId: number,
    userName:string
}
interface Product
{
    productId: number,
    producName: string
}
/*
    the below function is a way of telling compiler that who ever call this function will
    stamp the type of the function and this function is meant to return the same type of output 
*/
async function extractDetails<T>(what:string):Promise<T>
{
    const response= await fetch(what)
    const structured=await response.json()

    /*
        This is the very important usage of Type assertion, here we are saying TS compiler 
        to cnosider structured as of data type T, it does not automatically converts the 
        structured into the type T, but its just the way of saying ts that
        "I know what the output is and to believe me"
        This allows us to use the properties of the type T if mentioned any like
        of User or Product
    
    */
    return structured as T 
}

/*
    If you hover over the, await that is getting the red squiggly line, 
    the eroor is based on [TOP LEVEL AWAIT] concept

    Historically, JS would not allow using await outside the async function
    but modern JS allow user to use the await keyword right at the top of your file, 
    only if you  if your project is configured as an ES Module ("type": "module" inside your package.json file).
    If your project is configured under the older CommonJS standard,
    the compiler blocks root-level execution and forces you to wrap it inside an async code block.
*/

const user= await extractDetails<User>("https://qnopy.com");
//Obervation to make now we are able to use the properties of User interface as we have mentioned 
//this line in the function -> return structured as T

console.log(user.userName)
//-------------------------------------------------------------------------------------------------//
/*
    Here in the below function we are making a generic function, as we have used <T>
    there is a variable user, that is of type array containing T as each of its element
    and thsi fucntion returns T as the output not the complete array of T


*/
function usersOfQnopy<T>(users: T[]): T {
    return users as T
}
//the arrow function syntax for declaring the generic function
let getMoreUserDetials = <T>() => {}

/*
    But there is one flaw in the above usersOfQnopy function and would give runtime error
    in the line-> " return users as T "
    //we are explicitely telling the compiler to accept that users is going to be single T value
    but users is declared as T[] an array of T, not the single value

    here the compiler would accept it, but at runtime when somebody calls thsi fucntion in order to have one T value
    he would be receiving the array of T's.
*/
//-----------------------------------------------------------------------------------------------------------------------//

/* Very very good example of using the T[]*/
interface qnopyUsers 
{
    userName: string,
    userID: number,
    age: number
}
//Below function is used to find the oldest user, so we are assuming that the data we are receiving is 
//going to be in sorted fashion and we will return the user at 0th index
function qnopyUsersDetails<T>(users: T[]): T 
{
    if(users.length===0){
        throw new Error("Error in fetching the users from DB")
    }
    //we return a item not the whole array, you could pass any index value 
    return users[0];
}

//Here we are declaring userRecord as anarray of type qnopyUsers
let userRecord: qnopyUsers[]=[
     {userName:"Rehaan", userID: 12, age:22},
     {userName: "Makhija", userID: 24, age:23}
];
let oldestUser=qnopyUsersDetails(userRecord)
console.log(oldestUser.userName)

/*
    Because this is a generic, you can use this exact same function tomorrow to get the primary record 
    from an array of Products, Invoices, or Logs without rewriting a single line of filtering logic. 
*/

//---------------------------------------------------------------------------------------------------------------//