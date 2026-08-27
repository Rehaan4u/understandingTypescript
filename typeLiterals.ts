interface req {
    url :string,
    method: "GET" | "POST"
}
const req1 = {
    url:"htps://qnopy.com",
    method: "GET"
}
function handlereq(reqBody:req){
    console.log(`the request came from url: ${reqBody.url} and the method is ${reqBody.method}`)
}

//--------------------------------------------------------------------------------// 
//What if we directly pass the request ot the function  itself//
function handlereq1(url:string, method:"GET" | "POST" ){
    
}
const req2 = {
    url: "htps://qnopy.com",
    method: "GET"
} 
const req3 = {
    url: "htps://qnopy.com",
    method: "GET"
} as const
handlereq1(req2.url, req2.method)
handlereq1(req3.url, req3.method)

/* 
    The Squiggly red line you see when you try to use req2.method is because the method is declared as Union instead of string
    the req2.method is trying to store a string in place of "GET"|"POST"

    The way to correct is :
    (i) type assertion declare req2.method ( as "GET" ) or ( as "POST" )
    (ii) type asserting the whole object as (as const)

    earlier 
    // TypeScript infers the types as:
    // req.url: string (because you could change it to any other string later)
    // req.method: string (because you could change it to "POST" or "DELETE" later)

    Now after declaring it as a const
    // TypeScript now infers the exact, rigid literal types:
    // req.url: "https://example.com"
    // req.method: "GET"

    Beyond converting primitives into literal types, as const automatically marks every single property
     in the object—no matter how deeply nested—as readonly. 
        const req = { 
        url: "https://example.com", 
        method: "GET" 
        } as const;

// ❌ Compile Error: Cannot assign to 'method' because it is a read-only property.
req.method = "POST"; 
*/ 
//---------------------------------------------------------------------------------//