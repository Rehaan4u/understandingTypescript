/* 
            "THE GOOD PRACTICE"
    ts documentations suggest to use,--kind-- as one of the variable in the interfaces, 
    to find the what type is passsed into the fucntion
    as this condition check is required when using UNION

    Below is the example based on the Narrowing part of the documentation

    the --never-- decleration 
    There would be a case where you would narrow down the UNION case to a point where there would 
    be no possibilities left, in that case you set the default as never, 
    which will indicate a state which should not exist
*/
interface Circle
{
    //very important thing, here we are defining literals instead of type
    kind: "circle",
    radius: number
}

interface Square
{
    kind:"square",
    side: number
}

interface Rectangle
{
    kind: "Rectangle",
    length: number,
    breadth: number
}

type Shape= Circle | Square | Rectangle

// function getTypeOfShape(input: Shape)
// {
//     if(input.kind==="circle"){
//         return Math.PI * input.radius**2
//     }
//     else return input.side*input.side
// }

function getArea(shape: Shape): number
{
    switch(shape.kind)
    {
        case "circle" : 
            return Math.PI * shape.radius**2
        
        case "square" : 
            return  shape.side**2

        /*
            The never type is assignable to every type; however, no type is assignable to never (except never itself). 
            This means you can use narrowing and rely on never turning up to do exhaustive checking in a switch statement.

            For example, adding a default to our getArea function which tries to assign the shape to never 
            will not raise an error when every possible case has been handled.

            The error you are getting is, because we kept the defaut as a check if there was some changes that needed to 
            be handled, here in the type we have addred rectangle interface as a type
            but its not gettign handled by the switch

            and thus you see the error that type REctangel can not be assigned to type --never-- 
        */

        default:
        const  _exhaustivecheck: never = shape
        return _exhaustivecheck
    }
}

