
// //============session-I================================================= task uno ==============================================================================================

// const name = "Fares";
// let age = 21;
// var isStudent = true;

// const skills = ["HTML", "CSS", "JavaScript"];

// const address = {
//   city: "Riyadh",
//   country: "Saudi Arabia",
// };

// const userInfo = {
//   name,
//   age,
//   isStudent,
//   skills,
//   address,
// };

// console.log(userInfo);

// //============session-III================================================= task doe ==============================================================================================

// const userInfo = {
//   name: "Fares",
//   age: 21,
//   address: {
//     city: "Riyadh",
//     country: "Saudi Arabia"
//   }
// };

// const {
//   name,
//   address: { city }
// } = userInfo;

// function printNames(...names) {
//   console.log(names);
// }

// printNames("Fares", "Ali", "Mohammed");

// const arr1 = [1, 2, 3];
// const arr2 = [1,2,3,4];

// const text = `My name is ${name} and I live in ${city}.`;

// console.log(arr2);
// console.log(text);

// //============session-VI================================================= task tre ==============================================================================================

// const users = [
//   {
//     id: 1,
//     name: "Mark",
//     age: 25,
//     role: "admin",
//     skills: ["HTML", "CSS"]
//   },
//   {
//     id: 2,
//     name: "Sara",
//     age: 20,
//     role: "student",
//     skills: ["JavaScript"]
//   },
//   {
//     id: 3,
//     name: "Omar",
//     age: 22,
//     role: "student",
//     skills: ["HTML", "Python"]
//   }
// ];


// // 1 print all users names and roles

// users.forEach(function(user) {
//   console.log(user.name + " - " + user.role);
// });


// // 2 add a new user


// const newUser = {
//   id: 4,
//   name: "Nour",
//   age: 23,
//   role: "student",
//   skills: ["CSS"]
// };

// users.push(newUser);

// console.log(users);


// // 3 update a user's role

// const user = users.find(function(item) {
//   return item.id === 2;
// });

// if (user) {
//   user.role = "admin";
// }

// console.log(users);


// // 4 delete a user by id

// const index = users.findIndex(function(item) {
//   return item.id === 3;
// });

// if (index !== -1) {
//   users.splice(index, 1);
// }

// console.log(users);


// // 5 count admins


// const admins = users.filter(function(user) {
//   return user.role === "admin";
// });

// console.log("Admins:", admins.length);


// // 6 creat arr of all skills no dups

// const allSkills = [...new Set(users.flatMap(function(user) {
//   return user.skills;
// }))];

// console.log(allSkills);


// // 7 for...in loop

// for (let key in users[0]) {
//   if (users[0].hasOwnProperty(key)) {
//     console.log(key + ": " + users[0][key]);
//   }
// }


// // 8 display each user as key-value pairs
 
// users.forEach(function(user) {

//   console.log("-------------");

//   Object.entries(user).forEach(function(entry) {

//     let key = entry[0];
//     let value = entry[1];

//     if (Array.isArray(value)) {
//       value = value.join(", ");
//     }

//     console.log(key + ": " + value);
//   });

// });


// // 9 prevent direct mutation

// const copiedUsers = users.map(function(user) {
//   return {
//     ...user,
//     skills: [...user.skills]
//   };
// });

// copiedUsers[0].name = "Ali";

// console.log("Original:");
// console.log(users);

// console.log("Copied:");
// console.log(copiedUsers);


// // 10 reduce all user ages

// const totalAge = users.reduce(function(total, user) {
//   return total + user.age;
// }, 0);

// console.log("Total Age:", totalAge);

// // // ============session-V================================================= task quattro ==============================================================================================

const form = document.getElementById("registrationForm");

const username = document.getElementById("username");
const password = document.getElementById("password");
const nationalId = document.getElementById("nationalId");
const bio = document.getElementById("bio");

const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const nationalIdError = document.getElementById("nationalIdError");
const bioError = document.getElementById("bioError");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let isValid = true;

    usernameError.textContent = "";
    passwordError.textContent = "";
    nationalIdError.textContent = "";
    bioError.textContent = "";

    // Username
    if (username.value.trim() === "") {
        usernameError.textContent = "Username is required.";
        isValid = false;
    } else if (username.value.trim().length < 3) {
        usernameError.textContent = "Username must be at least 3 characters.";
        isValid = false;
    }

    // Password
    const pass = password.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(pass)) {
        passwordError.textContent =
            "Password must be at least 8 characters and contain uppercase, lowercase and a number.";
        isValid = false;
    }

    // Bio
    if (bio.value.length > 200) {
        bioError.textContent = "Bio must not exceed 200 characters.";
        isValid = false;
    }

    // National ID
    const id = nationalId.value;

    if (!/^\d{14}$/.test(id)) {
        nationalIdError.textContent = "National ID must contain exactly 14 digits.";
        isValid = false;
    } else if (id[0] !== "2" && id[0] !== "3") {
        nationalIdError.textContent = "National ID must start with 2 or 3.";
        isValid = false;
    } else {
        const genderDigit = Number(id[12]);

        if (genderDigit % 2 === 0) {
            nationalIdError.textContent = "Female";
        } else {
            nationalIdError.textContent = "Male";
        }
    }

    // Success
    if (isValid) {
        alert("Registration Successful!");
    }

});

