let users = []


const  ask = (message) => {
  let input = prompt(message);
  return input === null || input === "exit" ? null : input;
}

while (true) {
    let choice = ask(
        "1 - Sign up\n" +
        "2 - Login\n" +
        "3 - Change password\n" +

        "Enter your choice:"
    );

    if (choice === "1") {
        signUp();

    } else if (choice === "2") {
       login ()

    } else if (choice === "3") {
        console.log("Change password");

    } else if (choice === "exit") {
        continue;

    } else {
        console.log("Invalid choice");
    }
}
function signUp () {
    let name;
    let email;
    let age;
    let password;

    while (true) {
        name = ask("Enter your full name");
        if (name === null) continue;

        if (name !== name.trim()) {
            alert("No spaces at the start or end");
            continue;
        } else if (/[^a-zA-Z ]/.test(name)) {
            alert("Letters only");
            continue;
        } else if (name.replaceAll(" ", "").length < 5) {
            alert("Name must have at least 5 letters");
            continue;
        } else if (!/^[A-Z][a-z]*( [A-Z][a-z]*)*$/.test(name)) {
            alert("Write it like this: Hamza Sifi");
            continue;
        }

        break;
    }

    while (true) {
        email = ask("Enter your email");
        if (email === null) return;

        if (email !== email.trim()) {
            alert("No spaces at the start or end");
            continue;
        }

        email = email.toLowerCase();

        if (email.includes(" ")) {
            alert("No spaces in the middle");
            continue;
        } else if (email.length < 10) {
            alert("Email must have at least 10 characters");
            continue;
        } else if (email.split("@").length !== 2) {
            alert("Email must have exactly one @");
            continue;
        } else if (users.some(user => user.email === email)) {
            alert("This email already exists");
            continue;
        }

        break;
    }

    while (true) {
        age = ask("Enter your age");
        if (age === null) return;

        if (age.includes(" ")) {
            alert("No spaces allowed");
            continue;
        } else if (age.length === 0 || age.length >= 3) {
            alert("Age must be 1 or 2 digits");
            continue;
        } else if (/[^0-9]/.test(age)) {
            alert("Digits only");
            continue;
        }

        break;
    }

    while (true) {
        password = ask("Enter your password");
        if (password === null) return;

        if (password !== password.trim()) {
            alert("No spaces at the start or end");
            continue;
        } else if (password.includes(" ")) {
            alert("No spaces in the middle");
            continue;
        } else if (!/[@#\-+*\/]/.test(password)) {
            alert("Add at least one of: @ # - + * /");
            continue;
        } else if (password.length < 7) {
            alert("Password must have at least 7 characters");
            continue;
        }

        break;
    }

    while (true) {
        let passwordConfirmed = ask("Confirm your password");
        if (passwordConfirmed === null) return;

        if (passwordConfirmed !== password) {
            alert("Passwords do not match");
            continue;
        }

        users.push({ name: name, email: email, age: Number(age), password: password });
        alert("Account created");
        break;
    }
}
function login () {
    let user;
    while (true) {
        let email = ask("Enter your email");
        if (email === null) return;

        user = users.find(u => u.email === email.toLowerCase());

        if (user) break;

        alert("This email does not exist");
    }

    while (true) {
        let password = ask("Enter your password");
        if (password === null) return;

        if (password === user.password) {
            alert("Welcome " + user.name);
            break;
        }

        alert("Wrong password");
    }
}
function changePassword () {
    let user;
    let newPassword;
    while (true) {
        let email = ask("Enter your email");
        if (email === null) return;

        user = users.find(u => u.email === email.toLowerCase());

        if (user) break;

        alert("This email does not exist");
    }

    
    while (true) {
        newPassword = ask("Enter your new password");
        if (newPassword === null) return;

        if (newPassword.includes(" ")) {
            alert("No spaces allowed");
        } else if (!/[@#\-+*\/]/.test(newPassword)) {
            alert("Add at least one of: @ # - + * /");
        } else if (newPassword.length < 7) {
            alert("Password must have at least 7 characters");
        } else {
            break;
        }
    }

 
    while (true) {
        let confirmed = ask("Confirm your new password");
        if (confirmed === null) return;

        if (confirmed === newPassword) {
            user.password = newPassword;
            saveUsers();
            alert("Password changed");
            break;
        }

        alert("Passwords do not match");
    }
}
