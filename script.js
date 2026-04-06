function calculateBill() {
    let tickets = document.getElementById("tickets").value;
    let price = 999;
    let total = tickets * price;

    let offer = "";

    if (tickets >= 10) {
        total *= 0.5;
        offer = "50% Group Offer";
    }
    else if (tickets >= 4) {
        total *= 0.8;
        offer = "20% Group Offer";
    }

    document.getElementById("output").innerHTML =
        "Total Bill: ₹" + total + "<br>Offer Applied: " + offer +
        "<br><br>✅ Ticket Booked Successfully! Thank You!";
}