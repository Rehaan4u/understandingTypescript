type Persontype =
{
    name : string,
    hobbies : string[],
    showhobbiescorrect : () => void,
    showhobbieswrong : () => void
};

const Person: Persontype =
{
     name : "Rehaan",
    hobbies: ["development", "cars"],
    showhobbiescorrect() {
        console.log(`--corect version of this--`)
        this.hobbies.forEach((hobby) => {
            console.log(`${this.name} has ${hobby} as one of its hobbies`)
        })
    },
    showhobbieswrong() {
        console.log(`--this  is the wrong way--`)
        this.hobbies.forEach(function(hobby :string) {
            console.log(`Person named ${this.name} has ${hobby} as one of its hobbies`);
        }.bind(this))
    }
};
//Another cool example is creatign co-ordinates function, feature of Qnopy app
type Plot ={
    x: number,
    y:number
};

function coordinates(pt:Plot){
    console.log(`x-xoordinates of the plot is: ${pt.x}`),
    
    console.log(`y-xoordinates of the plot is: ${pt.y}`)
}
//coordinates({123,456}) <- You can just put the numbers, you have to mention the varibales and the same variables name
coordinates({x:123, y:456})

//You can combine two or more existing types and few more variables, and create a new type out of them
type creditnumber = {creditnumber: number}
type creditexp = {date:string}
type creditDetails = creditnumber & creditexp & {
    creditcvv: number
}

function addpaymentmethod(card: creditDetails): void{
    console.log(`Credit number: ${card.creditnumber}`)
}

//The method to declare an array
const heros: string[]=[]
 
//Difference between numeber[] | string[] & (number | string)[]
const value1:number[] | string[] = [1,2,3]
const value2:number[] | string[] = ["1", "2", "3"] // This is interpreted as the array would contain all numebers or all strings
//Type2
const value3:(number | string)[] = [1,2,"3"] //This ensure that you array can store both numebr and string values
//Integrating hard value
//Imagine a scenerio where user could be only a user, admin, superadmin
let who:"user" | "admin" | "superadmin"
who="Director"//this won't be allowed

//Creating and using tuple
//Type is an aliad creator, it can can lable any structure, shape, and data contrint into any customized lable
type TUsertuple=[string,number,boolean] //REmeber fro declaring tuple we use [] brackets and tuples are arrays with fixed variables and size
type who = "User" | "SuperAdmin" | "Admin"
type Person = {name: string, Mobile: number}
