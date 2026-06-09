import {useState} from "react";
import Logo from "./Logo";
import Home from "./Home";
import AboutUs from "./AboutUs";
import Contact from  "./Contact";

function App(){
  const [page,setPage]=useState("Hsome");
  return(
    <div>
      <Logo/>
      <button onClick={()=>setPage("home")}>Home</button>
       <button onClick={()=>setPage("Contact")}>Contact</button>
        <button onClick={()=>setPage("AboutUs")}>AboutUs</button>

        {page==="home"&&<Home/>}
        {page==="Contact"&&<Contact/>}
        {page==="Aboutus"&&<AboutUs/>}
    </div>
  );
}
export default App;
