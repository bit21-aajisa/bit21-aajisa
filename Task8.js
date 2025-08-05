
function hypotenuse (adjacent, opposite){
    new1= adjacent*adjacent;
    new2= opposite*opposite;

    result = new1+new2;
    hypotenuse = result *result;

    return hypotenuse;
}

let result = hypotenuse(7, 9);
console.log(result);