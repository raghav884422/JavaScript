class employee {
    constructor(name, id , salary) {
        this.name= name;
        this.id=id;
        this.salary = salary;
    }
    details() {
        console.log(`name: ${this.name} ,id ${this.id}, salary: ${this.salary}`)
    }
    skillsinfo() {
          console.log(`name: ${this.name}`)
    }
}
class developer extends employee {
       constructor(name, id , salary,skill) {
        super(name,id,salary)
        this.skill = skill;
       }
        skillsinfo() {
          console.log(`name: ${this.name} skills: ${this.skill.join(", ")}`);
    }
    projectOn(projectName) {
        console.log(`${this.name} is working on this project ${projectName} `);
    }
}
class tester extends employee {
       constructor(name, id , salary,tool) {
        super(name,id,salary)
        this.tool = tool;
       }
        skillsinfo() {
          console.log(`name: ${this.name} test using: ${this.tool.join(", ")}`)
    }
    projectOn(projectName) {
        console.log(`${this.name} is working on this project: ${projectName}`)
    }
}
const dev = new developer("raghav",101,5600000000000000000,["javascript","html","css"]);
dev.details();
dev.skillsinfo();
dev.projectOn("ecomerce website");
const test = new tester("raghav",101,56000,["javascript","html","css"]);
test.details();
test.skillsinfo();
test.projectOn("ecomerce website");


