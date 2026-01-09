console.log('i am ready')
//login button
document.getElementById('login-btn')
.addEventListener('click', function(event){
event.preventDefault()
const mobileNumber = 01815124577
const pinNumber =336699
//get value
const mobileNumberValue =document.getElementById('mobile-num').value
const mobileValueConverted = parseInt(mobileNumberValue)

const pinNumberValue = document.getElementById('pin-num').value
const pinNumConverted =parseInt(pinNumberValue)
// console.log(mobileValueConverted, pinNumConverted)

if(mobileValueConverted === mobileNumber && pinNumber === pinNumConverted){
    window.location.href ='home-page.html'
}
else{
    alert('Invalid Credentials')
}

})