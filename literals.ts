//Literals means lietrally assigning a value 
let hello: "Hello"
hello = "Hello"
hello = "Rehaan"
//Here in the above example I have 
//created a variable with leteral value as "Hello"
//so the variable hello can only take "Hello" as value and nothing else

//Literals can be assigned to function return types also
function compare(a:string, b:string): -1|0|1{
    return a===b?0:a>b?-1:0
} 
//Here in above example -1,0,1  are the literals