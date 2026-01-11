class student{
   constructor(name ,id,age,cgpa){
    this.age = age;
    this.name=name;
    this.id = id;
   this.cgpa = cgpa;
   }



    // properties
//  name = "gamana";
//   age;
//   id;
//   cgpa;
//   behaviour
 sex(name) {
    console.log(name +" is having best sex with me ")
  }
  sleep (name) {
    console.log(name +" is sleeping with me insted of husband")
  }
  suk(name){
    console.log(name+" is sucking my lund very perfectly")
  }
  study(){
    console.log("gamana is studing")
    return "raghav"
  }
}
// creating object wuthout class
const student1 = {
  name: "raghav",
  age: 45,
  id:56,
  

 sex :function(name) {
    console.log(name +" is having best sex with me ")
  }
};
// assecessing object 
console.log(student1.name)
console.log(student1.age)
console.log(student1.id)
console.log(student1.sex("gamana"))







//  const s = new student("gamana",101,28,6.5);
 //  s.age =56
 //  s.id = 101
//  console.log(s.name);
//  console.log(s.age)
//  console.log(s.id)
//  console.log(s.cgpa)
// s.sleep("gamana");
// s.sex("gamana");
// s.suk("gamana");
// s.study();
// const s1 = new student();
//  console.log(s.name);
//  s.age =56
//  s.id = 101
//  console.log(s.age)
//  console.log(s.id)
// s.sleep("ashorya");
// s.sex("ashorya");
// s.suk("ashorya");
// s.study();