// Global Scope
// creating a Secure Exam Portal (Scope & Data Isolation)
// You are building a small online exam system.
// Each student should have:
// A name
// A private score
// The ability to:

// Requirements
// The score must NOT be directly accessible from outside.
// Each student must have their own independent score.
// There must be a global variable called examTitle.

// Inside your solution:
// Use block scope somewhere meaningfully (let / const inside an if or loop).
// Demonstrate that the global variable can be accessed but not overwritten.
// explain the concept and give reasons why and how

const examTitle = "Final Exam"; // Global variable

function createStudent(name) {
    let score = 0; // Private variable, not accessible outside this function
    return {
        name: name,
        getScore: function() {
            return score;
        },
        setScore: function(newScore) {
            if (newScore >= 0 && newScore <= 100) {
                score = newScore;
            } else {
                throw new Error("Invalid score. Must be between 0 and 100.");
            }
        }
    };
}

// Demonstrating the functionality
const student1 = createStudent("Alice");
const student2 = createStudent("Bob");

student1.setScore(85);
student2.setScore(92);
console.log(`${student1.name}'s score: ${student1.getScore()}`); // Alice's score: 85
console.log(`${student2.name}'s score: ${student2.getScore()}`); // Bob's score: 92

// Accessing the global variable
console.log(`Exam Title: ${examTitle}`); // Exam Title: Final Exam
// Attempting to overwrite the global variable (this will not work)
try {
    examTitle = "Midterm Exam"; // This will throw an error because examTitle is a constant
} catch (error) {
    console.error("Cannot overwrite examTitle: " + error.message);
}
// Explanation:
// In this code, we have created a function `createStudent` that returns an object representing a student. Each student has a private variable `score` that cannot be accessed directly from outside the function. Instead, we provide getter and setter methods to access and modify the score. This ensures data isolation and encapsulation, as each student's score is independent and cannot be tampered with from outside the function.
// The global variable `examTitle` is declared using `const`, which means it cannot be reassigned. This allows us to access the exam title globally while preventing any accidental or intentional overwriting of its value. This design promotes data integrity and ensures that the exam title remains consistent throughout the application.
