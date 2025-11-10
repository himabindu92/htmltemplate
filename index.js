// Function to get and save form data
function getData() {
  // Get input values
  let name = document.getElementById("userName").value.trim();
  let email = document.getElementById("emailName").value.trim();
  let message = document.getElementById("userMsg").value.trim();

  // Check if any field is empty
  if (name === "" || email === "" || message === "") {
    alert("⚠️ Please fill in all fields before submitting!");
    return;
  }

  // Create an object with user data
  const userData = {
    name: name,
    email: email,
    message: message,
    time: new Date().toLocaleString() // Optional timestamp
  };

  let existingData = JSON.parse(localStorage.getItem("contactFormData")) || [];

  
  existingData.push(userData);

  localStorage.setItem("contactFormData", JSON.stringify(existingData));

  
  alert("Your message has been saved successfully!");

  document.getElementById("userName").value = "";
  document.getElementById("emailName").value = "";
  document.getElementById("userMsg").value = "";

  
  displaySavedData();
}

// Function to display saved data on the page
function displaySavedData() {
  let dataList = JSON.parse(localStorage.getItem("contactFormData")) || [];
  let outputDiv = document.getElementById("output");

  if (!outputDiv) return; 

  outputDiv.innerHTML = "<h4 Saved Messages:</h4>"

  dataList.forEach((data, index) => {
    outputDiv.innerHTML += `
      <div class="card p-2 mb-2">
        <strong>${index + 1}. ${data.name}</strong> <br>
        <em>${data.email}</em> <br>
        <p>${data.message}</p>
        <small>${data.time}</small>
      </div>
    `;
  });
}

// Display data automatically when page loads
window.onload = displaySavedData;
