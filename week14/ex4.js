function isPalindrome(word) {
const letter  =word.split("")
    let result= []
    for(let i =0; i<letter.length;i++){
        result.unshift(letter[i])
    }    
    result=result.join("")
    if(result==word){
        return true
    }else{
        return false
    }
};

let result1 = isPalindrome("madam");
console.log(result1); // true

let result2 = isPalindrome("hello");
console.log(result2); // false
