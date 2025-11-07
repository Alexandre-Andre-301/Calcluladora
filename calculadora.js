let display = document.querySelector('.display')
console.log(display)
function add(n){
    display.value += n
}
function Mostrar(){
    display.value = eval(display.value)
}
function limpar(){
    display.value = ' '
}
function inverter(){
    display.value = display.value * -1
}