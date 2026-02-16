console.log("Nueva version");


//Integramos los botones y elementos
const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const customTipInput = document.getElementById('custom-tip');
const totalAmountDisplay = document.getElementById('total-amount');
const tipAmountDisplay = document.getElementById('tip-amount');
const resetBtn = document.getElementById('reset-btn');
const tipButtons = document.querySelectorAll('.tip-btn');



//declaramos variables
let billValue = 0;
let tipValue = 0; // %propina
let peopleValue = 1;

billInput.addEventListener("input", () => {
  billValue = parseFloat(billInput.value) || 0;
  calculate();
});

peopleInput.addEventListener("input", () => {
  peopleValue = parseFloat(peopleInput.value) || 1;
  calculate();
});

tipButtons.forEach(button => {
  button.addEventListener("click", () => {
    tipValue = parseFloat(button.dataset.tip) / 100;
    calculate();
  });
});

customTipInput.addEventListener("input", () => {
  tipValue = parseFloat(customTipInput.value) / 100 || 0;
  calculate();
});



//Funcion para calcular la cuenta
function calculate(){
    if (peopleValue>=1){
let tipAmount = (billValue * tipValue) / peopleValue;
let total = (billValue + billValue * tipValue)/ peopleValue;

//Resultado
tipAmountDisplay.innerText = tipAmount.toFixed(2);
totalAmountDisplay.innerText = total.toFixed(2);
    }

}

resetBtn.addEventListener('click', () => {
  // Limpiamos los inputs
  billInput.value = '';
  peopleInput.value = '';
  customTipInput.value = '';
  
  // Reiniciamos las variables
  billValue = 0;
  tipValue = 0;
  peopleValue = 1;
  
  // Reiniciamos el texto en pantalla
  tipAmountDisplay.innerText = '0.00';
  totalAmountDisplay.innerText = '0.00';
});