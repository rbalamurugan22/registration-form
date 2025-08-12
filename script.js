// 🎉 Show welcome message on page load
window.addEventListener("load", () => {
    alert("👋 Welcome to Student Registration Page!");
});

// Reusable function for field validation
function validateField(value, message) {
    if (!value) {
        alert(message);
        return false;
    }
    return true;
}

document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value;
    let year = document.getElementById("year").value;
    let project = document.getElementById("project").value.trim();

    // Form validation with reusable function
    if (!validateField(name, "⚠ Name is required")) return;
    if (!validateField(email, "⚠ Email is required")) return;
    if (!validateField(department, "⚠ Department must be selected")) return;
    if (!validateField(year, "⚠ Year must be selected")) return;
    if (!validateField(project, "⚠ Project title is required")) return;

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("❌ Invalid email format");
        return;
    }

    alert("✅ Registration Successful");

    // Add the new student to a list dynamically
    let studentList = document.createElement("p");
    studentList.textContent = `👤 ${name} | 📧 ${email} | 🏫 ${department} | 🎯 ${project}`;
    document.querySelector(".container").appendChild(studentList);
});

// 🎨 Click button changes theme colors
document.getElementById("changeThemeBtn").addEventListener("click", () => {
    document.documentElement.style.setProperty('--primary-color', '#ff5733');
    document.documentElement.style.setProperty('--secondary-color', '#ffc300');
    alert("🎨 Theme colors changed!");
});
