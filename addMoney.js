document.getElementById('btn-add-money')
    .addEventListener('click', function (event) {
        event.preventDefault();
        const addMoney = getInputFieldValueById('input-add-money');
        const pinNumber = getInputFieldValueById('input-pin-number');
       
        if (isNaN(addMoney)) {
            alert('Filed to add money');
            return;
        }
        //wrong way to verify. do not try it at your serious website
        if (pinNumber === "1234") {

            const balance = getTextFieldValueById('account-balance');
            let addTk = Number(addMoney);
            let addBalance = Number(balance);

            if (addTk >= 5001) {
                alert('you can not do 5000 tk over add money')
                return;
            }

            const newBalance = addBalance + addTk;

            if (newBalance >= 55000) {
                alert('You account limit is full! You can not add more money ')
                return;
            }

            document.getElementById('account-balance').innerText = newBalance;

            //add to transaction history
            const p = document.createElement('p');
            p.innerText = `Added: ${addMoney} Tk. New Balance: ${newBalance} `;
            console.log(p)
            //should be a common function
            document.getElementById('transaction-form').appendChild(p)


        } else {
            alert('Failed to add the money');
        }
    });