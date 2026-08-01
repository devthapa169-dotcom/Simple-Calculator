const screen = document.querySelector('.input-screen');
const buttons = document.querySelectorAll('.input');
let calculated = false;
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    handleInput(button.dataset.value);
  });
});

function handleInput(value) {
    
  if (value === "C") {
    screen.textContent = "";
    calculated = false;
  }

  
  else if (value === "=") {
    console.log("before eval:", screen.textContent);
    if (screen.textContent === "") return; 

    try {
      screen.textContent = eval(screen.textContent);
      console.log("after eval:", screen.textContent);
      calculated = true;
    }

    catch {
      screen.textContent = "Error";
    }
  }

  else if (value === "DEL") {
    screen.textContent = screen.textContent.slice(0,-1);
  }

  else {
    if (screen.textContent === "Error") {
      screen.textContent = "";
    }

    if (calculated) {
      
      if (!isNaN(value) || value === ".") {
        screen.textContent = "";
      }
      calculated = false;
    }
    screen.textContent += value
  }
}

const allowedNumbers = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "/", "*", "-", "+", ".", "(", ")"];

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    handleInput("=");

  } else if (event.key === "Backspace") {
    handleInput("DEL");

  } else if (event.key === "Delete") {
    handleInput("C");
  
  } else if (allowedNumbers.includes(event.key)) {
    handleInput(event.key);
  }

  
});



