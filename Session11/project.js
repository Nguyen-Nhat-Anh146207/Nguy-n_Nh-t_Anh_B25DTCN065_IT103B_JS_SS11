let students = [
    { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
    { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
    { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" }
];
let index = 5;

const showMenu = () => {
    let choice = +prompt(`
    1.  Create Student
    2.Read All Students
    3.Filter Scholarship Candidates
    4.Update Student Profile
    5.Delete Record
    6.Compliance Verification
    7.Academic Statistics
    8.Data Normalization
    0. Exit
`);
    return choice;
};
// Thêm sinh viên
const createStudent = () => {

    let name = prompt("Enter student name:");
    if (!name || name.trim() === "") {
        return alert("Name cannot be empty!");
    }

    // Validate AGE (phải là số nguyên)
    let ageInput = prompt("Enter age (integer):");
    let age = Number(ageInput);

    if (!Number.isInteger(age) || age <= 0) {
        return alert("Age must be a valid positive integer!");
    }

    // Validate GPA (phải là số thực hợp lệ 0-10)
    let gpaInput = prompt("Enter GPA (0 - 10):");
    let gpa = Number(gpaInput);

    if (isNaN(gpa) || gpa < 0 || gpa > 10) {
        return alert("GPA must be a number between 0 and 10!");
    }

    // Validate STATUS
    let status = prompt("Enter status (active / inactive):");

    if (status !== "active" && status !== "inactive") {
        return alert("Status must be exactly 'active' or 'inactive'!");
    }

    let newStudent = {
        id: index++,
        name: name.trim(),
        age,
        gpa,
        status
    };

    students.push(newStudent);

    alert("Student created successfully!");
};
// Hiện ra danh sách
const showAllStudents = ()=> {
    let showStudents = students.map((student) =>
    `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}
`).join("\n");
return alert(`====All Students====\n${showStudents}`);
};
// Lọc sinh viên
const filterGpaStudents = () =>{
    let studentsGoodGpa = students.filter((student) =>{
        return student.gpa > 8;
    });
    let result = studentsGoodGpa = students.map((student) =>
         `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}
`).join("\n");
console.log(studentsGoodGpa);
console.log(studentsGoodGpa.length);

return alert(`Student with GPA > 8: ${result}\n total student: ${studentsGoodGpa.length} `);

    };
    const updateStudent = () => {
    let updateId = Number(prompt("Enter student ID to update:"));

    let found = false;

    students.forEach(st => {
        if (st.id === updateId) {
            st.name = prompt("Enter new name:");
            st.gpa = Number(prompt("Enter new GPA:"));
            found = true;
        }
    });

    alert(found ? "Update successful!" : "Student not found!");
};

const deleteStudent = () => {
    let deleteId = Number(prompt("Enter student ID to delete:"));

    let originalLength = students.length;

    students = students.filter(st => st.id !== deleteId);

    alert(
        students.length < originalLength
            ? "Delete successful!"
            : "Student not found!"
    );
};

const complianceCheck = () => {

    let hasUnder18 = students.some(st => st.age < 18);

    let statusValid = students.every(
        st => st.status === "active" || st.status === "inactive"
    );

    alert(`
===== COMPLIANCE CHECK =====
Has student under 18: ${hasUnder18}
All status valid: ${statusValid}
`);
};

const academicStats = () => {

    if (students.length === 0) {
        return alert("No data available!");
    }

    let total = students.reduce((sum, st) => sum + st.gpa, 0);

    let avg = total / students.length;

    alert(`Average GPA: ${avg.toFixed(2)}`);
};

const normalizeNames = () => {

    let upperNames = students.map(st => st.name.toUpperCase());

    alert("===== NORMALIZED NAMES =====\n" + upperNames.join("\n"));
};

    
const main = () => {
    let condition = true;
    while (condition) {
        switch (showMenu()) {
            case 1: {
                createStudent();
                break;
            };
            case 2: {
                showAllStudents();
                break;
            };
             case 3: {
                filterGpaStudents();
                break;
            };
             case 4:
                updateStudent();
                break;

            case 5:
                deleteStudent();
                break;

            case 6:
                complianceCheck();
                break;

            case 7:
                academicStats();
                break;

            case 8:
                normalizeNames();
                break;
            case 0: {
                console.log("Goodbye! Thank you for using Student Management System");
                condition = false;
                break;
            }

            default: {

                break;
            }

        }
    };
};
main();