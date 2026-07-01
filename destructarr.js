let arr=[10,[20,30],[50,60,[70,80]]];
let [a,b,...c]=arr;
console.log(a);
console.log(c);
console.log(b[1]);



let obj1={
  key1:"val1",
  key2:{
key3:"val3",
key4:"val4"
  }
}
let {key1,key2:[key4]}=obj1;


console.log(obj1.key4);



