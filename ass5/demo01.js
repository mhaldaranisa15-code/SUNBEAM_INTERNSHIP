const students = [
{
id: 1,
name: "Rahul Patil",
email: "rahul@gmail.com",
course: "MERN Stack",
marks: 85,
city: "Pune",
isActive: true,
},
{
id: 2,
name: "Priya Sharma",
email: "priya@gmail.com",
course: "Java",
marks: 92,
city: "Mumbai",
isActive: true,
},
{
id: 3,
name: "Amit Deshmukh",
email: "amit@gmail.com",
course: "Python",
marks: 68,
city: "Pune",
isActive: false,
},
{
id: 4,
name: "Sneha Joshi",
email: "sneha@gmail.com",
course: "MERN Stack",
marks: 75,
city: "Nashik",
isActive: true,
},
{
    id: 5,
name: "Rohan Shinde",
email: "rohan@gmail.com",
course: "Java",
marks: 55,
city: "Mumbai",
isActive: true,
},
{
    id: 6,
name: "Neha Pawar",
email: "neha@gmail.com",
course: "Python",
marks: 88,
city: "Pune",
isActive: true,
},
];

for(let i=0; i<students.length; i++)
{
    console.log("student records=", students[i])
}

students.map((student) => console.log("name=", student["name"], ",emai=", student["email"], ",course=", student["course"]))
students.filter((stud)=> stud["course"]="MERN Stack").forEach((stud)=>console.log(stud))
students.filter((stud)=> stud["marks"]>75).forEach((stud)=>console.log(stud));

const s = students.find((stud)=> {return stud["id"]=3;});
console.log("student with id 3=", s)

students.sort((a, b) => b.marks - a.marks);
console.log("sorted students=", students)

students.map((stud)=> stud["name"].toUpperCase()).forEach((stud)=>console.log(stud))