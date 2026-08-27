//Tuples are strict, fixed , array type datatype, which can store multiple different datatypes at the same time
let User0: [string, number]
//when using const you have to initialiize it with values also 
const User1: [string, number] = ["Rehaan", 123]

//Also we can modify the tuples after you declare them as the places are fixed and you can acces them using indexes
let Usertuple: [name: string, mobile: number] = ["Rehaan",8725903690]
Usertuple[0]="Makhija"
Usertuple[1]=5454590

//THe loophole, althoug tuple ensures strictness of fixed lenth and ensuring strict type ordering
//But is still boild down to an array when compiled into a JS file and thus it makes it eligible for 
//having methods applicable just like for an array
//but still you can't push any value it should of the type the tuple allows
Usertuple.push("Invalid value");
Usertuple.push(true)

//In the tuples there are two ways of defingin the tuples
//The below way ensure that tuple can store all string or all numebrs only
let payProvider: string[] | number[] 
payProvider = ["rehaan", "makhija"]
payProvider=[872,590,3690]
//The below way ensure that tuple can store mix of string, numebr and boolean
let payMethod: (string | number | boolean)[]
payMethod=["Rehaan", 8725903690, true,true,false]