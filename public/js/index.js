let users = []


function ask(message) {
  const input = prompt(message);
  return input === null || input === "exit" ? null : input;
}

while (true) {
  let  choice = ask("1: Sign up | 2: Login | 3: Change password");
  if (choice === "1"){
    signUp();
  }else if (choice === "2"){
     login();
  }else if (choice === "3"){
     changePassword();
  }else{
    alert("we need a number 1 or 2 or 3 ")
  }
}