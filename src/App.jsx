import React, { useEffect } from "react";

const App = () => {
  // Define the classes inside your component file (or import from another file)
  class Person {
    constructor(name, age) {
      this.name = name;
      this.age = age;
    }

    displayInfo() {
      return `Name: ${this.name}, Age: ${this.age}`;
    }
  }

  class Student extends Person {
    constructor(name, age, course) {
      super(name, age);
      this.course = course;
    }

    displayInfo() {
      return `${super.displayInfo()}, Course: ${this.course}`;
    }
  }

  class Teacher extends Person {
    constructor(name, age, subject) {
      super(name, age);
      this.subject = subject;
    }

    displayInfo() {
      return `${super.displayInfo()}, Subject: ${this.subject}`;
    }
  }

  // Create instances and display them when component mounts
  useEffect(() => {
    const student1 = new Student("Alice", 20, "Computer Science");
    const teacher1 = new Teacher("Mr. John", 45, "Mathematics");

    console.log(student1.displayInfo());
    console.log(teacher1.displayInfo());
  }, []);

  // Render output on the page as well:
  const student1 = new Student("Alice", 20, "Computer Science");
  const teacher1 = new Teacher("Mr. John", 45, "Mathematics");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Person Class Hierarchy Demo
      </h1>
      <p>{student1.displayInfo()}</p>
      <p>{teacher1.displayInfo()}</p>
    </div>
  );
};

export default App;
