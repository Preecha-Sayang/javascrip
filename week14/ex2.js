function reverseString(text) {
    const letter  =text.split("")
    let result= []
    for(let i =0; i<letter.length;i++){
        result.unshift(letter[i])
    }    
    return result.join("")


};

let result1 = reverseString("hello");
console.log(result1); // "olleh"

let result2 = reverseString("TechUp");
console.log(result2); // "pUhceT"