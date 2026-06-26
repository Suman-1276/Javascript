let student={
  student1 :{
name:"rahul",
  rollno:23
  },

 student2:{
  name:"raj",
  rollno:24

},
 student3:{
  name:"rohit",
  rollno:25
}
};
for(let key in student){
  console.log(`${key}:`,(student[key])); 
}