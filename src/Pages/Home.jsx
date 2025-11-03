import React from 'react'


const Home = () => {

  const token = localStorage.getItem("token");

if (token) {
  console.log("Token exists ➝", token);
} else {
  console.log("No token in localStorage ❌");
}




  return (
    <div>Home
    </div>
  )
}

export default Home