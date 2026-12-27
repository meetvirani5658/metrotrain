function bookTicket() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const passengers = document.getElementById('passengers').value;

    if (name == "") {
        document.getElementById("name").style.border = "1px solid red";
        document.getElementById("mess").innerHTML = "This is field is required";
        document.getElementById("mess").style.color = "red";
        document.getElementById("mess").style.fontSize = "14px";
        return;
    }

    else if (email == "") {
        document.getElementById("email").style.border = "1px solid red";
        document.getElementById("mess1").innerHTML = "This is field is required";
        document.getElementById("mess1").style.color = "red";
        document.getElementById("mess1").style.fontSize = "14px";
        return;
    }

    else if (passengers == "") {
        document.getElementById("passengers").style.border = "1px solid red";
        document.getElementById("mess4").innerHTML = "This is field is required";
        document.getElementById("mess4").style.color = "red";
        document.getElementById("mess4").style.fontSize = "14px";
        return;
    }

    else if (date == "") {
        document.getElementById("date").style.border = "1px solid red";
        document.getElementById("mess5").innerHTML = "This is field is required";
        document.getElementById("mess5").style.color = "red";
        document.getElementById("mess5").style.fontSize = "14px";
        return;
    }

    const res = document.getElementById('result');
    res.style.display = 'block';
    res.innerHTML = `
<p><strong>Name:</strong> ${name}</p>
<p><strong>Email:</strong> ${email}</p>
<p><strong>From:</strong> ${from}</p>
<p><strong>To:</strong> ${to}</p>
<p><strong>Passengers:</strong> ${passengers}</p>
<p><strong>Total Fare:</strong> &#8377;${passengers * 100} (Assuming 100 rupees per passenger)</p>
`;
}