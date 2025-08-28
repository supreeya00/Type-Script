interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

const employees: Employee[] = [
    { id: 1, name: "Praew", position: "CEO", salary: 170000 },
    { id: 2, name: "Koko", position: "Engineer", salary: 110500 },
    { id: 3, name: "Ball", position: "Developer", salary: 95000 },
    { id: 4, name: "Mean", position: "Manager", salary: 134000 }  
];

function findEmployeesByName(name: string): Employee[] {
    return employees.filter(emp => emp.name.toLowerCase() === name.toLowerCase());
}

console.log("All Employees:");
employees.forEach(emp => {
    console.log(`${emp.name} - ${emp.position} - ${emp.salary}`);
});

const foundEmployees = findEmployeesByName("Praew");
console.log("\nSearch result:");
if (foundEmployees.length > 0) {
    foundEmployees.forEach(emp => {
        console.log(`${emp.name} - ${emp.position} - ${emp.salary}`);
    });
} else {
    console.log("ไม่พบพนักงานที่ชื่อที่ค้นหา");
}
