const screen = document.querySelector('.input-screen');
const buttons = document.querySelectorAll('.input');
let calculated = false;
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value =  button.dataset.value;
    
    if (value === "C") {
      screen.textContent = "";
      calculated = "false";
    }

    
    else if (value === "=") {
      if (screen.textContent === "") return; 

      try {
        screen.textContent = eval(screen.textContent);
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
  });
});

