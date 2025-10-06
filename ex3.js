function findMax(nums) {
   //Start Coding Here
    let result = -Infinity
    for (let i=0; i<nums.length; i++){
        if(nums[i]>result){
            result=nums[i]
        }
    }
    return result
};

let result1 = findMax([1, 9, 3, 5]);
console.log(result1); // 9

let result2 = findMax([-10, -5, -2]);
console.log(result2); // -2