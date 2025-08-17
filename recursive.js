function reverseString(arr) {
   if (arr.length === 1) {
  return arr;
   } 
   else {
   return  arr.split('').reverse('').join('');
   }
}
console.log((reverseString("")));