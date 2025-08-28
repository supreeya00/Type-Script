class Course {
    name: string;
    grade: number;

    constructor(name: string, grade: number) {
        this.name = name;
        this.grade = grade;
    }
}

class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[]) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    addCourse(course: Course): void {
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
        return total / this.courses.length;
    }

    getCourseData(): { [key: string]: number } {
        const data: { [key: string]: number } = {};
        this.courses.forEach(c => {
            data[c.name] = c.grade;
        });
        data["Average"] = parseFloat(this.getAverage().toFixed(2));
        return data;
    }
}

const student1 = new Student(1, "Praew", [
    new Course("Software Engineering", 95),
    new Course("Web Designer", 89),
    new Course("Software Engineering", 87),
    new Course("Structure Relational Databases", 97)
]);

const student2 = new Student(2, "Koko", [
    new Course("Software Engineering", 69),
    new Course("Web Designer", 78),
    new Course("Software Engineering", 80),
    new Course("Structure Relational Databases", 76)
]);

const student3 = new Student(3, "Ball", [
    new Course("Software Engineering", 68),
    new Course("Web Designer", 72),
    new Course("Software Engineering", 89),
    new Course("Structure Relational Databases", 91)
]);

const students: Student[] = [student1, student2, student3];

function printStudents(title: string, students: Student[]) {
    console.log(`\n=== ${title} ===`);
    students.forEach(s => {
        console.log(`Student ID: ${s.studentID}, Name: ${s.name}`);
        console.table(s.getCourseData());
    });
}

printStudents("สถานะเริ่มต้นของข้อมูล", students);

student1.addCourse(new Course("Mathematics For Computer Science", 97));
student2.addCourse(new Course("Mathematics For Computer Science", 82));
student3.addCourse(new Course("Mathematics For Computer Science", 77));

printStudents("หลังจากเพิ่มรายวิชาให้นักศึกษา", students);
