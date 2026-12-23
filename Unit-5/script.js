fetch("student.json")
    .then(response => response.json())
    .then(student => {

        document.getElementById("name").innerText =
            student.name;

        document.getElementById("aboutText").innerText =
            student.about;

        // Display Education
        let educationList =
            document.getElementById("educationList");

        student.education.forEach(item => {
            let li = document.createElement("li");
            li.innerText = item;
            educationList.appendChild(li);
        });

        // Display Skills
        let skillsList =
            document.getElementById("skillsList");

        student.skills.forEach(skill => {
            let li = document.createElement("li");
            li.innerText = skill;
            skillsList.appendChild(li);
        });

        // Display Contact Information
        document.getElementById("email").innerText =
            "Email: " + student.email;

        document.getElementById("location").innerText =
            "Location: " + student.location;

    })
    .catch(error => {
        console.log("Error loading student data:", error);
    });