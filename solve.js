function miniMaxSum(arr) {
    // Write your code here
    let highest = [...arr].sort((a, b) => a - b);
    let lowest  = [...arr].sort((a, b) => b - a);
    
     highest = highest.slice(0, -1);
     lowest = lowest.slice(0, -1);
     
  let highSum = 0;
  let lowSum = 0;

   for(let i = 0; i < arr.length-1; i++) {
     highSum += highest[i];
     lowSum += lowest[i];
   }

 console.log(`${highSum} ${lowSum}`);

}
