abstract class TakePhoto
{
    constructor(public cameraMode: string, public filter: string){}
    // abstract savePhoto(): string <-If you want this method must be implemented by every class, make it a abstract method
}
/*
    See the error we are getting for Insta is because the paramter for "cameraMode" and "filter"
    is set as public in the parent class and is declared as protected and private in the Insta 

    Also, if you hover over the constructor, you will find TS saying to explicitely make a super call
    passing the variable camerMode and filter, one thing that matters here is that, you don't have to 
    pass the variable with same name, what super expects in the child class are two variables on of type string
    and another of type string only

    As Insta is a child class it can have its own variables and methods also
*/
class Insta extends TakePhoto
{
    constructor(
        public Burstime: number,
        protected cameraMode: string,
        private filter: string

    ){
        // super(cameraMode, filter)
    }
}
class Insta1 extends TakePhoto
{
    constructor(
        public Burstime: number,
        public Mode: string,
        public filter: string

    ){
        super(Mode, filter)
    }
}