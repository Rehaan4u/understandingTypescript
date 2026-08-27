
/*Enums is just a way to keep your shared variables with values assigned at one place and accessing them from Enum as its propert itself 
rather than declaring and lingering those varibles all over you code file

Enums comes in three flavours 
    1.Numeric 
    2.String
    3.Heterogeneuos
*/
//numeric 
enum proState {
    Running = 1,
    Waiting = 0,
    Stopped = -1
}

let currState = proState.Running
//currState=1, if no numebr was assigned to them, then it would have been 0 as Numeric enum automatically assigns the values in incrementing manner 

const enum containerHealth {
    Running = "Running",
    Stoped = "Stoped",
    Scaled = "Scaled"    
}
let containHealth=containerHealth.Stoped
 
//----------------------------------------------------//

export enum PaymentProvider {
    Stripe = "Stripe",
    GPay="GPay"
}
export interface Transaction {
    Username: string,
    Payment_id: string,
    PayementMethod:PaymentProvider
}

//In the above exmaple we have restricted the PaymentMethods to be from some limited resources using the enum PaymentPRovider
//--------------------------------------------------------//