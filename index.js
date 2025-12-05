const transactionList = document.getElementById('transaction-list')

/*
    <a href="#" class="list-group-item list-group-item-action" aria-current="true">
      <div class="d-flex w-100 justify-content-between">
        <h5 class="mb-1">Wire Transfer: Rhyse</h5>
        <small class="amount text-danger">-$500.00</small>
      </div>
      <p class="mb-1">Transfer out (DEBIT)</p>
      <div class="d-flex remaining-balance">
        <small>12/3/2025 13:03</small>
        <small>Balance: $15,050.00</small>
      </div>
      
    </a>
*/
let balance = 15000
document.getElementById('account-balance').innerText = `$${balance.toFixed(2)}`

function addToTransactionList() {
  // Collect data
  const amountIn = document.getElementById('transfer-in')
  const amountToDeposit = Number(amountIn.value)
  amountIn.value = ''

  balance += amountToDeposit
  document.getElementById('account-balance').innerText = `$${balance.toFixed(2)}`

  // Create element structure using DOM methods
  const listGroupItem = document.createElement('a')
  listGroupItem.classList.add('list-group-item', 'list-group-item-action')
  listGroupItem.href = '#'

  const topSection = document.createElement('div')
  topSection.classList.add('d-flex', 'w-100', 'justify-content-between')

  const h5 = document.createElement('h5')
  h5.classList.add('mb-1')
  h5.innerText = 'Deposit'

  const depositAmount = document.createElement('div')
  depositAmount.classList.add('amount', 'text-success')
  depositAmount.innerText = `$${amountToDeposit.toFixed(2)}`

  topSection.append(h5, depositAmount)

  const middleSection = document.createElement('p')
  middleSection.classList.add('mb-1')
  middleSection.innerText = 'Transfer in (CREDIT)'

  const lastSection = document.createElement('div')
  lastSection.classList.add('d-flex', 'remaining-balance')

  const small1 = document.createElement('small')
  const now = new Date()
  small1.innerText = `${now.toLocaleString()}`

  const small2 = document.createElement('small')
  small2.innerText = `Updated Balance: $${balance.toFixed(2)}`

  lastSection.append(small1, small2)

  listGroupItem.append(topSection, middleSection, lastSection)
  transactionList.append(listGroupItem)

  // Show alerts
  document.getElementById('deposit-successful').innerHTML = `
    <div class="alert alert-success alert-dismissible fade mt-2 show" role="alert">
    Deposit Successful!
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `
}

function sendMoney() {
  // Collect data  
  const amountOut = document.getElementById('amount-to-transfer')
  const amountToTransfer = Number(amountOut.value)
  amountOut.value = ''
  const type = document.getElementById('transfer-type').value
  const name = document.getElementById('name').value
  const form = document.getElementById('transfer-form')
  form.reset()
  balance -= amountToTransfer
  document.getElementById('account-balance').innerText = `$${balance.toFixed(2)}`


  // Create element structure using DOM methods
  const listGroupItem = document.createElement('a')
  listGroupItem.classList.add('list-group-item', 'list-group-item-action')
  listGroupItem.href = '#'

  const topSection = document.createElement('div')
  topSection.classList.add('d-flex', 'w-100', 'justify-content-between')

  const h5 = document.createElement('h5')
  h5.classList.add('mb-1')
  h5.innerText = `${type} Transfer: ${name}`

  const amount = document.createElement('div')
  amount.classList.add('amount', 'text-danger')
  amount.innerText = `$-${amountToTransfer.toFixed(2)}`

  topSection.append(h5, amount)

  const middleSection = document.createElement('p')
  middleSection.classList.add('mb-1')
  middleSection.innerText = 'Transfer out (Debit)'

  const lastSection = document.createElement('div')
  lastSection.classList.add('d-flex', 'remaining-balance')

  const small1 = document.createElement('small')
  const now = new Date()
  small1.innerText = `${now.toLocaleString()}`

  const small2 = document.createElement('small')
  small2.innerText = `Updated Balance: $${balance.toFixed(2)}`

  lastSection.append(small1, small2)

  listGroupItem.append(topSection, middleSection, lastSection)

  // Keep latest transaction on the top 
  const existingList = transactionList.innerHTML
  transactionList.innerHTML = ''
  transactionList.append(listGroupItem)
  transactionList.innerHTML += existingList


  // Show alerts
  document.getElementById('transfer-successful').innerHTML = `
    <div class="alert alert-success alert-dismissible fade mt-2 show" role="alert">
    Transfer Successful!
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `
}
