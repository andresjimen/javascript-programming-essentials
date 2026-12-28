let count = 0; // Initialize count to 0.

function increaseCount() {
    count++; // Increment the count by 1.
    displayCount(); // Call the function to update the display.
    checkCountValue(); // Call the function to check the count value.
}

function checkCountValue() {
    if (count === 10) {
        alert("Your Instagram post gained 10 followers! Congratulations!");
    } else if (count === 20) {
        alert("Your Instagram post gained 20 followers! keep it up!");
    } 
}

function displayCount() {
    document.getElementById("countDisplay").textContent = count; // Display the count in the HTML.
}

function resetCount(){
    count = 0; // Reset the count to 0.
    displayCount(); // Update the display after resetting.
    alert("Followers count has been reset."); // Alert the user that the count has been reset.
}