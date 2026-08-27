/*

    Getter and setter for the classes in tS,are provided by ts itself you use get to a private value
    and set to set the value of private variable

    Another important thing, the red squiggly line you get for the [ get method ] is because tS doesn't want you to 
    set any return type for the [set function]
     
    In a class ,you acces variables using "this" pointer

*/
class Features
{
    private owner:string="Qnopy"
    constructor( f1:string, public f2:string){}

    get getOwner(): string {
        return this.owner
    }
/*
    **
    Also one very very important observation here to make is that, in the get f1name you are not able 
    to acces the f1 value using this.f1 but the same is opposite for get f2name, this is because
    in the class Feature's contructor f2 is provided woth property as public, this ensure that f2 is declared as class variable
    and not a temporary variable

    whereas, f1 is not given any parameter property hence it is considered as temp variable for constructor only
    so no other methods can acces it as the class does not initialse it as this.f2=f2
*/
    get f1name(): string{
        return this.f1
    }

    get f2name(): string {
        return this.f2
    }

    //The squiggly line is because you have set the retrun type of the function as void!
    set setOwner(newOwner: string): void{
        this.owner=newOwner
    }
}