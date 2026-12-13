let a = 10;
const b =20;
var c =30;

console.log(a);
console.log(b);
console.log(c);

function one(){

    username = "sudhanshu"
    function two(){
        const website = "youtube"
        console.log(username);
    }

    //console.log(website);
    two()
}

//one()

// ++++++++++++++++++++++++++interesting++++++++++++++++++++++

console.log(addone(5))
function addone(num){ // this is normal function
    return num + 1
}


addTwo(5)
const addTwo = function(num){ // here variable is holding  the function
    return num + 2
}