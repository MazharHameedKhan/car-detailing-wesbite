function redirectToBooking(carType, plan, price) {
    // Redirect to the booking form with URL parameters
    const url = `booking.html?car_type=${carType}&plan=${plan}&price=${price}`;
    window.location.href = url;
}
 // Populate form fields based on URL parameters
 document.getElementById('car-type').value = getURLParameter('car_type');
 document.getElementById('plan').value = getURLParameter('plan');
 document.getElementById('price').value = `$${getURLParameter('price')}`;

  // Set the current year dynamically
  document.getElementById("current-year").textContent = new Date().getFullYear();