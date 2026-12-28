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
function signUp () {
    let name;                              

    while (true) {
    name = ask("Enter your full name");     
    if (name === null) continue;

    if (name !== name.trim()) {
      alert("No spaces at the start or end")
      continue;
    } else if (/[^a-zA-Z ]/.test(name)) {
      alert("Letters only")
      continue;
    } else if (name.replaceAll(" ", "").length < 5) {
      alert("Name must have at least 5 letters")
      continue;
    } else if (!/^[A-Z][a-z]*( [A-Z][a-z]*)*$/.test(name)) {
     alert("Write it like this: Hamza Sifi");
     continue;
    }

    break;                               
}

 

}