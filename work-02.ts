class Course {
    courseName: string;
    grade: number;

    constructor(courseName: string, grade: number) {
        this.courseName = courseName;
        this.grade = grade;
    }
}

class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
    }

    addCourse(courseName: string, grade: number): void {
        const course = new Course(courseName, grade);
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
        return total / this.courses.length;
    }

    showInfo(): void {
        console.log(`\nรหัส: ${this.studentID}, ชื่อ: ${this.name}`);
        this.courses.forEach(c => {
            console.log(`  วิชา: ${c.courseName}, เกรด: ${c.grade}`);
        });
        console.log(`  เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}`);
    }
}

const student1 = new Student(1, "Alice");
student1.addCourse("Math", 3.5);
student1.addCourse("English", 3.0);
student1.addCourse("Physics", 3.8);
student1.addCourse("Chemistry", 2.9);

const student2 = new Student(2, "Bob");
student2.addCourse("Math", 2.5);
student2.addCourse("English", 3.2);
student2.addCourse("History", 3.6);
student2.addCourse("Art", 4.0);

const student3 = new Student(3, "Charlie");
student3.addCourse("Math", 3.7);
student3.addCourse("Biology", 3.9);
student3.addCourse("English", 2.8);
student3.addCourse("Programming", 4.0);

const students = [student1, student2, student3];

console.log("=== ข้อมูลนักศึกษา รอบแรก ===");
students.forEach(st => st.showInfo());

student1.addCourse("Programming", 4.0);
student2.addCourse("Physics", 3.1);
student3.addCourse("Chemistry", 3.5);

console.log("\n=== ข้อมูลนักศึกษา หลังเพิ่มวิชาใหม่ ===");
students.forEach(st => st.showInfo());
