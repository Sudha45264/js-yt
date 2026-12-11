function sayMyname(){
    console.log("hello");
}

//sayMyname()

// function addTwoNumbers(number1,number2){
//     console.log(number1+number2);
// } 

function addTwoNumbers(number1,number2){
    // let result = number1 + number2;
    // return result
    return number1 + number2
}

const result = addTwoNumbers(3,4)
console.log("Result: ", result);

function loginUserMessage(username){
    if(username === undefined){ //!username -> same as username === undefined
        console.log("please enter a username")
        return
    }
    return `${username} just logged in`
}

//console.log(loginUserMessage("Sudhanshu"))
//console.log(loginUserMessage())

function calculateCartPrice(...num1){ //... -> called rest operator
    return num1
}
//console.log(calculateCartPrice(200,400,500,2000))

//passing object 
const user ={
    username: "Sudhanshu",
    price: 199
}

function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
}
//handleObject(user)

//passing array
const myNewArray = [200, 400, 100, 600]
function resultSecondvalue(myArray){
    return myArray[1]
}
console.log(resultSecondvalue(myNewArray));