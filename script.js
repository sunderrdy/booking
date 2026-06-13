
let selectedMovie="";


function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;


if(user && pass){

document.getElementById("login").style.display="none";
document.getElementById("main").style.display="block";

}

else{

alert("Enter username and password");

}

}



function selectMovie(movie){

selectedMovie=movie;

document.getElementById("movieName").innerHTML=
"Booking: "+movie;

}



function book(){

if(selectedMovie==""){

alert("Please select a movie");

}

else{

alert(
"Ticket booked successfully!\nMovie: "
+selectedMovie
);

}

}
