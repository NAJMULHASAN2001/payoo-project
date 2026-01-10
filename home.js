console.log('file connected')

const validPin = 336699;
const transactionData = []

//function to get input value
//method 1
// function getInputValueNum(id){
//     const inputField = document.getElementById(id)
//     const inputFieldValue = inputField.value
//     const inputFieldValueNumber = parseInt(inputFieldValue)
//     console.log(inputFieldValueNumber);
// }

//method 2

function getInputValueNum(id) {
    const inputValueNum = parseInt(document.getElementById(id).value)
    return inputValueNum;
}

function getInputValue(id) {
    const inputValue = document.getElementById(id).value
    return inputValue;
}
//innertxt value
function getInnerText(id) {
    const innertextValue = parseInt(document.getElementById(id).innerText)
    return innertextValue;
}
//set innertext
function setInnerText(value) {
    const availableBalanceElement = document.getElementById('available-balance').innerText = value
    return availableBalanceElement;
}
//toggle function
function handleToggle(id) {
    const forms = document.getElementsByClassName('form')
    for (const form of forms) {
        form.style.display = 'none'
    }
    document.getElementById(id).style.display = 'block'
}
//function to toggle button
function handleButtonToggle(id) {
    const formBtns = document.getElementsByClassName('form-btn')
    for (const btn of formBtns) {
        btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]')
        btn.classList.add('border-gray-300')
    }
    document.getElementById(id).classList.remove('border-gray-300')
    document.getElementById(id).classList.add('border-[#0874f2]', 'bg-[#0874f20d]')
}


document.getElementById('add-money-btn').addEventListener('click', function (event) {
    event.preventDefault()
    console.log('button-clicked')
    const bank = getInputValue('bank')

    const accountNumber = getInputValueNum('account-number')

    const amount = getInputValueNum('add-amount')

    if(amount <= 0){
        alert('invalid amount')
        return;
    }

    const pin = getInputValueNum('add-pin')
     const availableBalance = parseInt(document.getElementById('available-balance').innerText)

    if (accountNumber.length < 11) {
        alert('please provide valid number')
        return;
    }
    if (pin !== validPin) {
        alert('provide valid pin')
        return;
    }
     const totalBalance = availableBalance + amount;
    // document.getElementById('available-balance').innerText = totalBalance;
    setInnerText(totalBalance)
    //for history
    const data = {
        name: 'add money',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log(transactionData)


})

//cashout
document.getElementById('withdraw-money').addEventListener('click', function (event) {
    event.preventDefault()
    console.log('btn clicked')
    const agentNum = document.getElementById('agent-num').value
    const amount2 = parseInt(document.getElementById('amount2').value)
    const pinNum = parseInt(document.getElementById('add-pin2').value)
    const availableBalance = parseInt(document.getElementById('available-balance').innerText)

    if(amount2<=0 || amount2> availableBalance ){
        alert('invalid amount')
        return;
    }

    console.log(agentNum, amount2, pinNum)

    if (agentNum.length < 11) {
        alert('go to hell')
        return;
    }
    if (pinNum !== validPin) {
        alert('provide valid pin')
        return;
    }
    totalBalance = availableBalance - amount2;
    document.getElementById('available-balance').innerText = totalBalance;
    console.log(totalBalance)
    //for history

    const data = {
        name: 'Cash out',
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log(transactionData)

})

document.getElementById('transaction-btn').addEventListener('click', function (event) {
    const transactionContainer = document.getElementById('transaction-container')
    transactionContainer.innerText=''

    for (const data of transactionData) {
        const div = document.createElement('div')
        div.innerHTML = `
                            <div class=" bg-white rounded-xl p-3 flex items-center justify-between">
                        <div class="flex items-center gap-6">
                            <div class=" p-3 rounded-full bg-[#f4f5f7] ">
                                <img src="assets/wallet1.png" class="mx-auto" alt="">
                            </div>
                            <div class="ml-2">
                                <h1>${data.name}</h1>
                                <p>${data.date}</p>
                            </div>


                        </div>
                        <i class="fa-solid fa-ellipsis-vertical"></i>
                    </div>
        `
        transactionContainer.appendChild(div)
    }
})





//toggling feature

document.getElementById('add-btn')
    .addEventListener('click', function (event) {
        handleToggle('add-money-parent')
        handleButtonToggle('add-btn')

        // document.getElementById('cashout-parent').style.display ='none'
        // document.getElementById('add-money-parent').style.display ='block'
        //  document.getElementById('transfer-money-parent').style.display ='none'
        //or
        // const forms =document.getElementsByClassName('form')
        // for( const form of forms){
        //     form.style.display ='none'
        // }
        // document.getElementById('add-money-parent').style.display='block'

    })

document.getElementById('Cashout-btn')
    .addEventListener('click', function (event) {
        handleToggle('cashout-parent')
        handleButtonToggle('Cashout-btn')
        // document.getElementById('add-money-parent').style.display ='none'
        // document.getElementById('cashout-parent').style.display ='block'
        //  document.getElementById('transfer-money-parent').style.display ='none'

        // const forms =document.getElementsByClassName('form')
        // for( const form of forms){
        //     form.style.display ='none'
        // }
        // document.getElementById('cashout-parent').style.display='block'
    })

document.getElementById('transfer-btn')
    .addEventListener('click', function (event) {

        handleToggle('transfer-money-parent')
        handleButtonToggle('transfer-btn')

        // document.getElementById('add-money-parent').style.display ='none'
        // document.getElementById('cashout-parent').style.display ='none'
        // document.getElementById('transfer-money-parent').style.display ='block'

        // const forms =document.getElementsByClassName('form')
        // for( const form of forms){
        //     form.style.display ='none'
        // }
        // document.getElementById('transfer-money-parent').style.display='block'
    })


document.getElementById('bonus-btn')
    .addEventListener('click', function (event) {

        handleToggle('get-bonus-parent')
        handleButtonToggle('bonus-btn')

    })
document.getElementById('bil-btn')
    .addEventListener('click', function (event) {

        handleToggle('pay-bill-parent')
        handleButtonToggle('bil-btn')

    })

document.getElementById('transaction-btn')
    .addEventListener('click', function (event) {

        handleToggle('transaction-parent')
        handleButtonToggle('transaction-btn')

    })