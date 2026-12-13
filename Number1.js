//1--> Check a number is even or odd.

// function isEvenOrOdd(n){
//     if(n!=0){
//         if(n%2===0){
//             console.log(`${n} is even.`);
//         }
//         else{
//             console.log(`${n} is odd.`);
//         }
//     }
//     else{
//         console.log(`0 is neither even nor odd.`);
//     }
// }

// isEvenOrOdd(20);



//2-->  Find square of a given number.

// function calcSquare(n){
//     console.log(`The square of ${n} is :`+n*n);
// }
// calcSquare(0);

// 3--> Write a js program to find first n even numbers.

// function firsteven(n){
//     let evens = [];
//     let i = 1;
//     while(evens.length<n){
//         if(i%2==0){
//             evens.push(i);
//         }
//         i++;
//     }
//     console.log(evens);
// }

// firsteven(20);

// function checkEvenOrOdd(n) {
//     if (n != 0) {
//         if (Math.trunc(n / 2) * 2 == n) {
//             console.log("Even");
//         }
//         else {
//             console.log("Odd");
//         }
//     }
//     else {
//         console.log(`${n} is neither even nor odd.`);
//     }
// }

// checkEvenOrOdd(100);

//4--> Write a js program to find sum of first n even numbers.

// function sumOfFirsteven(n){
//     let evens = [];
//     let i = 1;
//     while(evens.length<n){
//         if(i%2==0){
//             evens.push(i);
//         }
//         i++;
//     }
//     let sumEven = evens.reduce((acc,ele)=>acc+ele,0);
//     console.log(sumEven);
// }

// sumOfFirsteven(20);

// or


// function sumOfNEven(n){
//     let sum = 0;
//     let count = 0;
//     let i = 1;
//     while(count<n){
//         if(i%2===0){
//             sum+=i;
//             count++;
//         }
//         i++;
//     }
//     console.log(`The sum of the first ${n} even numbers is :`+sum);
// }
// sumOfNEven(15);



// 5--> Wajsp to find the biggest number from given two numbers.

// function findLargestNum(a,b){
//     a>b?console.log(a):console.log(b);
// }
// findLargestNum(10,12);


//6--> Find Second largest among three numbers.

// function secondLargest(a, b, c) {
//     let arr = [a, b, c];
//     let sortArr = arr.sort((a,b)=>b-a);
//     let secondLargestNum = sortArr.find(ele => ele < sortArr[0]);
//     console.log(secondLargestNum ? secondLargestNum : "all are same numbers.");
// }

// secondLargest(5,1,2);


//7-->WAJSP how many digits present in a given number.

// function digitCount(n){
//     let count = 0;
//     while(n>0){
//         n = Math.floor(n/10);
//         count++;
//     }
//     console.log(`The number has ${count} digits.`);
// }

// digitCount(1);


//8--> WAJSP to print the each digit of a given number.

// function printDigit(n){
//     while(n>0){
//         console.log(n%10);
//         n = Math.floor(n/10);
//     }
// }

// printDigit(1233);


//9--> WAJSP TO REVERSE A NUMBER.

// function reverseNumber(n){
//     let rev = 0;
//     while(n>0){
//         rev = rev*10 + n%10;
//         n = Math.floor(n/10);
//     }
//     console.log("Reversed number is: "+rev);
// }

// reverseNumber(112);

//10--> WAJSP TO CALCULATE SUM ALL DIGIT.

// function sumOfDigit(n) {
//     let sum = 0
//     while (n > 0) {
//         sum+=n%10;
//         n = Math.floor(n / 10);
//     }
//     console.log("The sum of digit is: "+sum);
// }

// sumOfDigit(201);


//11-->WAJSP to count how many even and odd digits present in a given number.

// function countEvenOddDigit(n){
// let evenCount = 0, oddCount = 0;
//     while(n>0){
//         let digit = n%10;
//         (digit%2===0)? evenCount++ : oddCount++;
//         n = Math.floor(n/10);
//     }
//     console.log(`Even digit count is : ${evenCount}\nOdd digit count is : ${oddCount}`);
// }

// countEvenOddDigit(112345667);


// 12-->WAJSP to find sum of the square of the each digit of a given number.

// function sumOfSquareOfDigit(n){
//     let sum = 0;
//     while(n>0){
//         let digit = n % 10;
//         sum += digit**2;
//         n = Math.floor(n/10);
//     }
//     console.log(`Sum of the square of the each digit is: ${sum}`);
// }

// sumOfSquareOfDigit(112);

//13--> WAJSP TO COUNT HOW MANY ZEROES ARE IN A NUMBER.

// function countZero(n){
//     let count = 0;
//     while(n>0){
//         let digit = n%10;
//         if(digit == 0){
//             count++;
//         }
//         n = Math.floor(n/10);
//     }
//     console.log("The number of zero present in the given number is :"+count);
// }
// countZero(0);

//WAJSP

//14--> WAJSP to find number of nine(9) between 1 to 100.
// function countNine(){
//     let count = 0;
//     for(i = 1 ;i<100;i++){
//         let n = i;
//         while(n>0){
//             let digit = n%10;
//             if(digit == 9){
//                 count++;
//             }
//             n = Math.floor(n/10);
//         }
//     }
//     console.log("The number of 9 is :"+count);
// }

// countNine();


//15--> WAJSP TO CHECK NUMBER IS PALINDROME NUMBER OR NOT.

// function checkPalindrome(n) {
//     let orig = n;
//     let rev = 0;
//     while (n > 0) {
//         rev = rev * 10 + n % 10;
//         n = Math.floor(n / 10);
//     }
//     if (orig === rev) {
//         console.log(`${orig} is a palindrome number.`);
//     }
//     else {
//         console.log(`${orig} is not a palindrome number.`);
//     }
// }

// checkPalindrome(221);


//16--> WAJSP TO FIND FIRST n PALINDROME NUMBER OF (TWO,THREE,FOUR...) DIGIT NUMBER.

// function checkPalindrome(n) {
//     let orig = n;
//     let rev = 0;
//     while (n > 0) {
//         rev = rev * 10 + n % 10;
//         n = Math.floor(n / 10);
//     }
//     return orig==rev;
// }
// function firstNPalinfromNum(digit) {
//     let palindromes = [];
//     let start = 10;
//     while(palindromes.length<digit){
//         if(checkPalindrome(start)){
//             palindromes.push(start);
//         }
//         start++;
//     }
//     palindromes.forEach(ele=>console.log(ele));
// }

// firstNPalinfromNum(2);


//17--> WAJSP TO FIND FACTORIAL OF A NUMBER.

// function factorial(n){
//     let fact = 1;
//     while(n>0){
//         fact*=n;
//         n--;
//     }
//     console.log(`Factorial is: ${fact}`);
// }

// factorial(5);


//18--> WAJSP TO PRINT MULTIPLICATIOIN TABLE OF UNUMBER.

// function multiplicationTable(n){
//     let i = 1;
//     while(i<=10){
//         console.log(`${n} * ${i} = ${n*i}`);
//         i++;
//     }
// }
// multiplicationTable(5);


//19--> WAJSP to find wheather a given number is armstrong or not.

// function digitCount(n){
//     let count = 0;
//     while(n>0){
//         count++;
//         n = Math.floor(n/10);
//     }
//     return count;
// }

// function isArmstrongNum(n){
//     let orig = n;
//     let length = digitCount(n);
//     let sum = 0;
//     while(n>0){
//         sum+= (n%10)**length;
//         n = Math.floor(n/10);
//     }
//     return orig==sum;
// }

// if(isArmstrongNum(153)){
//     console.log(`Armstrong`);
// }
// else{
//     console.log(`Not Armstrong`);
// }

//20--> WAJSP to print all the armstrong numbers from 1 to 1000.

// function digitCount(n){
//     let count = 0;
//     while(n>0){
//         count++;
//         n = Math.floor(n/10);
//     }
//     return count;
// }

// function isArmstrongNum(n){
//     let orig = n;
//     let length = digitCount(n);
//     let sum = 0;
//     while(n>0){
//         sum+= (n%10)**length;
//         n = Math.floor(n/10);
//     }
//     return orig==sum;
// }

// function printArmstrongs(){
//     for(let i = 1 ; i<=1000 ; i++){
//         if(isArmstrongNum(i))
//             console.log(i);
//     }
// }

// printArmstrongs();


//21-->WAJSP TO CHECK WHEATHER A NUMBER IS PRIME OR NOT.
// function isPrime(n){
//     for(let i = 2; i<= Math.floor(n/2);i++){
//         if(n%i==0)
//             return false;
//     }
//     return true;
// }

// if(isPrime(71))
//     console.log("Prime");
// else
//     console.log("Not Prime");


// or
// function isPrime(n){
//     let count =0;
//     for(let i = 2;i<=Math.floor(n/2);i++){
//         if(n%i==0){
//             count++;
//         }
//     }
//     if(count==0){
//         console.log(`${n} is prime number.`);
//     }
//     else{
//         console.log(`${n} is not a prime number.`);
//     }
// }

// isPrime(100);

//22-->WAJSP TO PRINT ALL PRIME NUMBERS BETWEEN 1 TO 100.

// function isPrime(n){
//     let count =0;
//     for(let i = 2;i<=Math.floor(n/2);i++){
//         if(n%i==0){
//             count++;
//         }
//     }
//     return count==0;
// }

// function printPrimeNums(){
//     for(let i = 2;i<=100;i++){
//         if(isPrime(i)){
//             console.log(i);
//         }
//     }
// }

// printPrimeNums();



//23--> WAJSP TO CHECK A GIVEN NUMBER IS A PERFECT NUMBER OR NOT.

// function isPerfect(n){
//     let sum = 0;
//     for(let i = 1;i<=Math.floor(n/2);i++){
//         if(n%i==0)
//             sum+=i;
//     }
//     if(sum==n)
//         console.log("Perfect");
// }
// isPerfect(6);


//24--> WAJSP TO PRINT ALL THE PERFECT NUMBER BETWEEN 1 TO 1000;
// function isPerfect(n){
//     let sum = 0;
//     for(let i = 1;i<=Math.floor(n/2);i++){
//         if(n%i==0)
//             sum+=i;
//     }
//     return sum==n;
// }

// function findPerfect(){
//     for(let i = 1 ; i<=1000;i++){
//         if(isPerfect(i))
//             console.log(i);
//     }
// }
// findPerfect();

//25--> WAJSP TO PRINT ALL FACTORS OF A GIVEN NUMBER.

// function findFactors(n){
//     for(let i = 1 ;i<=n; i++){
//         if(n%i==0){
//             console.log(i);
//         }
//     }
// }

// findFactors(100);


//26-->WAJSP TO COUNT THE NO. OF FACTOR OF A GIVEN NUMBER.

// function countFactor(n){
//     let count = 0;
//     for(let i = 1 ;i<=n; i++){
//         if(n%i==0){
//             count++;
//         }
//     }
//     console.log(`The number of factor of ${n} is :`+count);
// }
// countFactor(14);


//27-->WAJSP TO FIND SUM OF ALL FACTORS OF A GIVEN NUMBER.

// function findSumOfFactor(n){
//     let sum = 0;
//     for(let i = 0;i<=n;i++){
//         if(n%i==0)
//             sum+=i;
//     }
//     console.log(`The sum of all the factor of ${n} is :${sum}`);
// }

// findSumOfFactor(7);


//28--> WAJSP TO FIND GCD/HCF OF TWO NUMBERS.

// function findHCF(a,b){
//     while(b!=0){
//         let rem = a%b;
//         a = b;
//         b = rem;
//     }
//     console.log(a);
// }
// findHCF(3,9);


// OR


// function findHCF(a,b){
//     let n = a>b ? b : a;
//     while(n>0){
//        if(a % n == 0 && b % n == 0)
//             return n;
//        n--;
//     }
//     return 1;
// }

// console.log(findHCF(7,2));


//29-->WAJSP TO FIND LCM OF TWO NUMBER.

// function findLCM(a,b){
//     let lcm = a;
//     while(lcm % b !== 0){
//         lcm+=a;
//     }
//     console.log(lcm);
// }
// findLCM(1,1);

// OR


// function findLCM(a,b){
//     let n = a>b?a:b;
//     for(let i = n;i<=a*b;i+=n){
//         if(i % a == 0 && i % b == 0)
//             return i;
//     }
//     return a*b;
// }
// console.log(findLCM(8,2));



//30-->WAJSP TO FIND LARGEST DIGIT PRESENT IN A NUMBER.

// function findLargestDigit(n){
//     let largestDigit = 0;
//     while(n>0){
//         let digit = n%10;
//         if(digit>largestDigit)
//             largestDigit = digit;
//         n = Math.floor(n/10);
//     }
//     return largestDigit;
// }
// console.log(`The largest digit is : ${findLargestDigit(98)}`);

// //31--> WAJSP TO FIND SMALLEST DIGIT IN A GIVEN NUMBER.

// function findSmallestDigit(n){
//     let smallestDigit = 9;
//     while(n>0){
//         let digit = n%10;
//         if(digit<smallestDigit)
//             smallestDigit = digit;
//         n = Math.floor(n/10);
//     }
//     return smallestDigit;
// }
// console.log(`The smallest digit is : ${findSmallestDigit(101)}`);

//32--> WAJSP TO  COUNT THE OCCURENCE OF A GIVEN DIGIT IN A NUMBER.

// function findOccurence(n,digit){
//     let occ = 0;
//     while(n>0){
//         if(digit == n % 10)
//             occ++;
//         n = Math.floor(n/10);
//     }
//     console.log(`The occurence of ${digit} is ${occ}`);
// }
// findOccurence(12233842227,2);

//33-->WAJSP TO FIND FREQUENCY OF EACH DIGIT IN A GIVEN NUMBER.

// function digiFrequency(n){
//     let obj = {};
//     while(n>0){
//         let digit = n % 10;
//         obj[digit] = (obj[digit] || 0) + 1;
//         n = Math.floor(n/10);
//     }
//     console.log(obj);
// }
// digiFrequency(123456765342341);

//34-->WAJSP TO CHECK A NUMBER CONTAINS ANY DUPLICATE DIGITS.

// function checkDuplicateDigit(n) {
//     let obj = {};
//     while (n > 0) {
//         let digit = n % 10;
//         obj[digit] = (obj[digit] || 0) + 1;
//         n = Math.floor(n / 10);
//     }
//     let arr = [];
//     for (let key in obj) {
//         if (obj[key] > 1) {
//             arr.push(key);
//         }
//     }
//     if(arr.length)
//         return arr;
//     else
//         return null;
// }

// console.log(checkDuplicateDigit(1234));

// or

// function checkDuplicateDigit(n) {
//     let obj = {};
//     while (n > 0) {
//         let digit = n % 10;
//         obj[digit] = (obj[digit] || 0) + 1;
//         if(obj[digit]>1)
//             return "Number contains duplicate digits.";
//         n = Math.floor(n / 10);
//     }
//     return "Number does not contain duplicate digits.";
// }

// console.log(checkDuplicateDigit(1));

//35--> WAJSP TO REMOVE ALL ZERO FROM A NUMBER.

// function reverseNumber(n){
//     if (n === 0) return undefined;
//     let rev = 0;
//     while(n>0){
//         rev = rev*10 + n%10;
//         n = Math.floor(n/10);
//     }
//     return rev;
// }
// function removeZeroFromNum(n) {
//         let temp = 0;
//     while (n > 0) {
//         let last = n % 10;
//         if (last != 0) {
//             temp = temp * 10 + last;
//         }
//         n = Math.floor(n / 10);
//     }
//     return reverseNumber(temp);
// }

// console.log(removeZeroFromNum(10));


//36--> WAJSP TO REMOVE DUPLICATE DIGITS FROM THE A NUMBER.

// function reverseNumber(n) {
//     if (n === 0) return undefined;
//     let rev = 0;
//     while (n > 0) {
//         rev = rev * 10 + n % 10;
//         n = Math.floor(n / 10);
//     }
//     return rev;
// }
// function removeDuplicateDigit(n) {
//     let rev = reverseNumber(n);
//     let obj = {};
//     let op = 0;
//     while (rev > 0) {
//         let digit = rev % 10;
//         obj[digit] = (obj[digit] || 0) + 1;
//         if (obj[digit]==1) {
//             op = op * 10 + digit;
//         }
//         rev = Math.floor(rev / 10);
//     }
//     return op;
// }

// console.log(removeDuplicateDigit(12234276));

//37-->WAJSP TO CHECK WHEATHER THE DIGITS ARE IN ASCENDING ORDER IN A NUMBER.

// function checkAscOrder(n) {

// }


//40-->WAJSP TO CHECK WHEATHER A NUMBER IS A STRONG NUMBER OR NOT.

// function factorial(n){
//     let fact = 1;
//     for(let i = 1;i<=n;i++){
//             fact*=i;
//     }
//     return fact;
// }
// function checkStrongNum(n){
//     let copy = n;
//     let factSum = 0
//     while(n>0){
//         factSum +=factorial(n%10);
//         n = Math.floor(n/10);
//     }

//     if(copy === factSum)
//         console.log(`${copy} is a Strong Number.`);
//     else
//         console.log(`${copy} is not a Strong Number.`);
// }
// checkStrongNum(143);


//41--> WAJSP TO PRINT ALL STRONG NUMBERS FROM 1 TO 1000.

// function factorial(n){
//     let fact = 1;
//     for(let i = 1;i<=n;i++){
//             fact*=i;
//     }
//     return fact;
// }
// function checkStrongNum(n){
//     let copy = n;
//     let factSum = 0
//     while(n>0){
//         factSum +=factorial(n%10);
//         n = Math.floor(n/10);
//     }
//     return copy == factSum;
// }
// function printStrongNum(){
//     for(let i = 1 ;i<=100000;i++){
//         if(checkStrongNum(i))
//             console.log(i);
//     }
// }
// printStrongNum();


//42--> WAJSP TO CHECK WHEATHER A NUMBER IS A HARSHAD/NIVEN NUMBER OR NOT.

// function checkHarshad(n) {
//     let copy = n;
//     let digitSum = 0;
//     while(n>0){
//         digitSum+=n%10;
//         n = Math.floor(n/10);
//     }
//     if(copy%digitSum === 0)
//         console.log(`${copy} is a Harshad number.`);
//     else
//         console.log(`${copy} is a Harshad number.`);
// }
// checkHarshad(15);


//43--> WAJSP TO CHECK WHEATHER A NUMBER IS AUTOMORPHIC NUMBER OR NOT.

// function checkAutomorphicNum(n) {
//     let square = n ** 2;
//     while (n > 0) {
//         if (n % 10 !== square % 10)
//             return false;
//         n = Math.floor(n / 10);
//         square = Math.floor(square / 10);
//     }
//     return true;
// }
// if(checkAutomorphicNum(76))
//     console.log("Automorphic.");
// else
//     console.log("Not Automorphic.");

// OR

// function checkAutomorphicNum(n) {
//     let square = n ** 2;
//     while (n > 0) {
//         if (n % 10 == square % 10) {
//             n = Math.floor(n / 10);
//             square = Math.floor(square / 10);
//         }
//         else
//             return "Not Automorphic";
//     }
//     return "Automorphic";
// }
// console.log(checkAutomorphicNum(76));


//44-->WAJSP TO CHECK WHEATHER A GIVEN NUMBER IS A NEON NUMBER OR NOT.

// function checkNeonNum(n){
//     let sum = 0;
//     let numSquare = n**2;
//     while(numSquare>0){
//         sum += numSquare % 10;
//         numSquare = Math.floor(numSquare/10);
//     }
//     if(sum === n)
//         console.log(`${n} is a Neon number.`);
//     else
//         console.log(`${n} is not a Neon number.`);
// }

// checkNeonNum(9);



// 45-->WAJSP TO CHECK WHEATHER A GIVEN NUMBER IS A DUCK NUMBER OR NOT.

// function checkDuckNum(n) {
//     while (n > 0) {
//         let digit = n % 10;
//         if (digit === 0)
//             return true;
//         n = Math.floor(n / 10);
//     }
//     return false;
// }

// console.log(checkDuckNum(100));


// 46--> WAJSP TO CHECK WHEATHER A GIVEN NUMBER IS A SPY NUMBER OR NOT.

// function checkSpyNum(n){
//     let digitSum = 0;
//     let digitProd = 1;
//     while(n>0){
//         let digit = n % 10;
//         digitSum += digit;
//         digitProd *= digit;
//         n = Math.floor(n/10);
//     }
//     if(digitProd === digitSum)
//         console.log("The number is a SPY number.");
//     else
//         console.log("The number is not a SPY number.");
// }

// checkSpyNum(122);


// 47--> WAJSP TO CHECK WHEATHER A GIVEN NUMBER IS A SUNNY NUMBER OR NOT.

// function checkSunnyNum(n){
//     let next = n+1;
//     let sqRt = next**(1/2);
//     if(sqRt**2 === next)                                    // sqRt === Math.floor(sqRt)
//         console.log(`${n} is a Sunny number.`);
//     else
//         console.log(`${n} is not a Sunny number.`);
// }
// checkSunnyNum(99);
























































































































































































































































































//WAJSP TO PRINT THE FIRST N ELEMENT OF FIBINACCI SERIES.

// function fibonacci(n){
//     let series =[0,1];
//     let i = 2;
//     while(series.length<n){
//         // series.push(series[series.length-1]+series[series.length-2]);
//         series[i] = series[i-1]+series[i-2];
//         i++;
//     }
//     console.log(series);
// }

// fibonacci(10);



// function checkArmStrong(n){
//     let copy = n;
//     let sum = 0;
//     let digitCount = 0;
//     while(n>0){
//         digitCount++;
//         n = Math.floor(n/10);
//     }
//     let temp = copy;
//     while(temp>0){
//         sum+= (temp % 10)** digitCount;
//         temp = Math.floor(temp/10);
//     }
//     return copy === sum;
// }

// console.log(checkArmStrong(153));

// let n = 4;
// for (let i = 1; i <= n; i++) {
//     let row = "";
//     let count = 0;
//     for (let j = 1; j <= n; j++) {
//         if (i >= j) {
//             ++count;
//             row += `${count} `;
//         }
//         else
//             row+="  ";
//     }
//     console.log(row);
// }



