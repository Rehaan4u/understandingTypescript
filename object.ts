//The correct syntax to pass the object into the function as an input variable
function Username({name, isvalid}:{name:string, isvalid:boolean}){}

//Weirdo:1->Here we can pass more than required variables, in the function call
function connect_to_DB({userid, google_auth}:{userid:string, google_auth:boolean}):{}{
    return {new_passwd:1234}
}
let client={userid:"Qnopy@123",name:"Rehaan",google_auth:true, isVerified:true, email:"rehaan.makhija@qnopy.com"}

connect_to_DB(client)
