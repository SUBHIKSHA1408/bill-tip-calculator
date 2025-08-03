function calculateTip() {
  const bill = parseFloat(document.getElementById("bill").value);
  const tip = parseFloat(document.getElementById("tip").value);
  const people = parseInt(document.getElementById("people").value);

  if (isNaN(bill) || isNaN(tip) || isNaN(people) || people <= 0) {
    document.getElementById("result").innerText = "Please enter valid inputs.";
    return;
  }

  const tipAmount = (bill * (tip / 100));
  const total = bill + tipAmount;
  const perPerson = total / people;

  document.getElementById("result").innerHTML =
    `Tip: $${tipAmount.toFixed(2)}<br>
     Total: $${total.toFixed(2)}<br>
     Per Person: $${perPerson.toFixed(2)}`;
}
