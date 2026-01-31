const container = document.getElementById("container");

const ul = document.createElement("ul");

const students = [
  { name: "Rahul", marks: 85 },
  { name: "Priya", marks: 92 },
  { name: "Aman", marks: 78 }
];

students.forEach(student => {
  const li = document.createElement("li");
  li.textContent = `${student.name} – ${student.marks}`;

  li.style.backgroundColor = "#d1e7dd";
  li.style.margin = "8px";
  li.style.padding = "8px";
  li.style.listStyleType = "none";

  ul.appendChild(li);
});

container.appendChild(ul);

//Explanation of the code:
// This JavaScript code dynamically creates a student list using DOM manipulation. 
// First, the <div> element with the id container is selected. 
// Then a <ul> element is created and appended inside the div. 
// An array of student objects is used to generate multiple <li> elements, 
// where each list item displays the student’s name and marks in the format Name – Marks. 
// Finally, background color and spacing are applied to each list item using JavaScript styling, 
// and the list is displayed on the webpage.