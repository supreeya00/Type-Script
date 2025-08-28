var Course = /** @class */ (function () {
    function Course(name, grade) {
        this.name = name;
        this.grade = grade;
    }
    return Course;
}());
var Student = /** @class */ (function () {
    function Student(studentID, name, courses) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }
    Student.prototype.addCourse = function (course) {
        this.courses.push(course);
    };
    Student.prototype.getAverage = function () {
        if (this.courses.length === 0)
            return 0;
        var total = this.courses.reduce(function (sum, c) { return sum + c.grade; }, 0);
        return total / this.courses.length;
    };
    Student.prototype.getCourseData = function () {
        var data = {};
        this.courses.forEach(function (c) {
            data[c.name] = c.grade;
        });
        data["Average"] = parseFloat(this.getAverage().toFixed(2));
        return data;
    };
    return Student;
}());
var student1 = new Student(1, "Praew", [
    new Course("Software Engineering", 95),
    new Course("Web Designer", 89),
    new Course("Software Engineering", 87),
    new Course("Structure Relational Databases", 97)
]);
var student2 = new Student(2, "Koko", [
    new Course("Software Engineering", 69),
    new Course("Web Designer", 78),
    new Course("Software Engineering", 80),
    new Course("Structure Relational Databases", 76)
]);
var student3 = new Student(3, "Ball", [
    new Course("Software Engineering", 68),
    new Course("Web Designer", 72),
    new Course("Software Engineering", 89),
    new Course("Structure Relational Databases", 91)
]);
var students = [student1, student2, student3];
function printStudents(title, students) {
    console.log("\n=== ".concat(title, " ==="));
    students.forEach(function (s) {
        console.log("Student ID: ".concat(s.studentID, ", Name: ").concat(s.name));
        console.table(s.getCourseData());
    });
}
printStudents("สถานะเริ่มต้นของข้อมูล", students);
student1.addCourse(new Course("Mathematics For Computer Science", 97));
student2.addCourse(new Course("Mathematics For Computer Science", 82));
student3.addCourse(new Course("Mathematics For Computer Science", 77));
printStudents("หลังจากเพิ่มรายวิชาให้นักศึกษา", students);
