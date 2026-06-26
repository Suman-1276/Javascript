let arr=[1,2,3];
let cubeArr=arr.map(val=>val*val*val);
arr.map => (return val*3)

console.log(cubeArr);

let Oddarr=cubeArr.filter(val=>val%2!==0);
console.log(Oddarr);

let result=Oddarr.reduce((mul,val)=>mul*val,1);
console.log(result);



