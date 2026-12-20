document.getElementById('btn-cash-out')
    .addEventListener('click', function (event) {
        event.preventDefault();

        const cashOut = getInputFieldValueById('input-cash-out')
        const pinNumber = getInputFieldValueById('input-cash-out-pin')
    
        if (isNaN(cashOut)) {
            alert('Filed to cash out')
            return;
        }
        if (pinNumber === "1234") {


            const balance = getTextFieldValueById('account-balance');
            let outTk = Number(cashOut);
            
            if ( outTk >= balance) {
                alert('You do not have enough money to cash out')
                return;
            }

            const newBalance = balance - outTk;
            document.getElementById('account-balance').innerText = newBalance;

            //cash out to transaction history
            const c = document.createElement('p');
            c.innerText = `cash out: ${cashOut} Tk. New Balance: ${newBalance} `;
            console.log(c)
            //should be a common function
            document.getElementById('transaction-form').appendChild(c)
        } else {
            alert('No money for you.....')
        }
    });