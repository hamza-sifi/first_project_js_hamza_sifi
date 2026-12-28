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
        console.log("Login");

    } else if (choice === "3") {
        console.log("Change password");

    } else if (choice === "exit") {
        continue;

    } else {
        console.log("Invalid choice");
    }
}
