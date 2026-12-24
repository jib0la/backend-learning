function transfer(balance, amount) {
  if (amount <= 0) {
    return "Invalid amount";
  }
  if (amount > balance) {
    return "Insufficient balance";
  }
  return "Successful. New balance: " + (balance - amount);
}

console.log(transfer(2000, 5000));
console.log(transfer(2000, -500));
console.log(transfer(0, 2000));

function checkPin(savedPin, typedPin) {
    if (savedPin === typedPin) {
        return "welcome";
    } else {
        return "wrong pin";
    }
}

console.log(checkPin("1234", "1234"));
console.log(checkPin("1234", "9999"));