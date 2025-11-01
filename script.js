class Student {
    constructor(name, grade) {
    this.name = name;
    this.grade = grade; // Потрібно для Завдання 5
  }
    displayInfo() {
        console.log(`The name is ${this.name}`);
    };

    #visits = 0;
    incrementVisits() {
        return this.#visits++;
    };

    get fullName() {
    return this.name;
    };
    
    set fullName(newName) {
    this.name = newName;
    };

    static compareGrades(studentA, studentB) {
    if (studentA.grade > studentB.grade) {
      return `${studentA.name} має вищий бал.`;
    } else if (studentB.grade > studentA.grade) {
      return `${studentB.name} має вищий бал.`;
    } else {
      return "Бали однакові.";
    }
 };
};

class GraduateStudent extends Student {
    #formatInfo() {
    return `Thesis Title: ${this.thesisTitle}`;
    };
    
    constructor(name, grade, thesisTitle) {
    super(name, grade); 
    this.thesisTitle = thesisTitle;
  }

  displayInfo() {
    super.displayInfo(); 
    console.log(this.#formatInfo());
  }
}

Array.prototype.avg = function() {
  if (this.length === 0) {
    return 0;
  }
  const sum = this.reduce((acc, val) => acc + val, 0);
  return sum / this.length;
};

console.log("--- Аспірант ---");
const gs1 = new GraduateStudent("Тетяна", 98, "Quantum Computing");
gs1.displayInfo();

console.log("\n--- Студент ---");
const s1 = new Student("Андрій", 90);
s1.incrementVisits();
console.log(`Візити: ${s1.incrementVisits()}`);

console.log("\n--- Статичний метод ---");
console.log(Student.compareGrades(s1, gs1));