interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

const employees: Employee[] = [
    { id: 1, name: "Alice", position: "Developer", salary: 60000 },
    { id: 2, name: "Bob", position: "Designer", salary: 50000 },
    { id: 3, name: "Charlie", position: "Manager", salary: 70000 },
];

function findEmployeeByName(employees: Employee[], name: string): Employee | undefined {
    return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

function showAllEmployees(employees: Employee[]): void {
    console.log("=== ข้อมูลพนักงานทั้งหมด ===");
    employees.forEach(emp => {
        console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
    });
}

showAllEmployees(employees);

const searchName = "John";
const result = findEmployeeByName(employees, searchName);

console.log("\n=== ผลการค้นหา ===");
if (result) {
    console.log(`เจอพนักงาน: ID ${result.id}, Name: ${result.name}, Position: ${result.position}, Salary: ${result.salary}`);
} else {
    console.log(`ไม่พบพนักงานชื่อ ${searchName}`);
}
