/*
    The very important use case of " in " is given below as an example
    basically its another way of checking type instead of using typeof
    by asking does the current data type has the follwing property or not
*/

interface User
{
    Uname: string,
    Uid: number,
    isUser: boolean
}

interface Admin
{
    isAdmin: boolean
}

function printWho(input:User | Admin) {
    //Basically it says if the variable that is being accepted as an input,
    //deos it have " x " as one of its properties 
    if("isUser" in input)
    {
        console.log(`Is a user with the name: ${input.Uname}`)
    }
    else if("isAdmin" in input)
    {
        console.log("Is a Admin")
    }
    //See even we have no interface that has invalid bu still we can have a check 
    //using the --in--
    else if("invalid" in input)
    {
        console.log("Invalid user")
    }
}