var employees = [
    { id: 1, name: "Praew", position: "CEO", salary: 170000 },
    { id: 2, name: "Koko", position: "Engineer", salary: 110500 },
    { id: 3, name: "Ball", position: "Developer", salary: 95000 },
    { id: 4, name: "Mean", position: "Manager", salary: 134000 }
];
function findEmployeesByName(name) {
    return employees.filter(function (emp) { return emp.name.toLowerCase() === name.toLowerCase(); });
}
console.log("All Employees:");
employees.forEach(function (emp) {
    console.log("".concat(emp.name, " - ").concat(emp.position, " - ").concat(emp.salary));
});
var foundEmployees = findEmployeesByName("Praew");
console.log("\nSearch result:");
if (foundEmployees.length > 0) {
    foundEmployees.forEach(function (emp) {
        console.log("".concat(emp.name, " - ").concat(emp.position, " - ").concat(emp.salary));
    });
}
else {
    console.log("ไม่พบพนักงานที่ชื่อที่ค้นหา");
}
