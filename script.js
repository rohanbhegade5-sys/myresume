// Add your photo link here
document.getElementById("profilePhoto").src = "myphoto.jpeg";

// MCA-based skills
const skills = [
    "Java Programming",
    "Data Structures",
    "Web Development (HTML, CSS, JavaScript)",
    "Database Management (MySQL, MongoDB)",
    "Operating Systems",
    "Software Engineering",
    "Problem Solving",
    "Git & GitHub"
];

const skillsList = document.getElementById("skillsList");

skills.forEach(skill => {
    let li = document.createElement("li");
    li.textContent = skill;
    skillsList.appendChild(li);
});