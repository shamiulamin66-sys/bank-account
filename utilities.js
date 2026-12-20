function getInputFieldValueById(id){
    const inputValue = document.getElementById(id).value;
    return inputValue;
}

function getTextFieldValueById(id){
    const textValue = document.getElementById(id).innerText;
    const textNumber = parseFloat(textValue);
    return textNumber;
}

function showSectionById(id){
    // Hide all form sections
    document.getElementById('add-money-form').classList.add('hidden');
    document.getElementById('cash-out-form').classList.add('hidden');
    document.getElementById('transaction-form').classList.add('hidden');
    // Show the requested section by ID
    document.getElementById(id).classList.remove('hidden');
}