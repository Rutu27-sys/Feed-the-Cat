import React from 'react'
import {useState} from 'react'
import landingBg from "../assets/loginbg.png";
import playBtn from "../assets/playbtn.png";
import preferenceBtn from "../assets/preferencebtn.png";
import catalogueBtn from "../assets/catlogbtn.png";
import traitsBtn from "../assets/poraitsbtn.png";
import catbody from "../assets/catbody.png";
import cattail from "../assets/cattail.png";
import "./MainMenu.css";
import Play from "./Play.jsx";
import Prefer from "./Prefer.jsx";
import Catlog from "./Catlog.jsx";
import Potraits from "./Potraits.jsx";

const MainMenu = () => {
   const [isPlaying,setIsPlaying] = useState(false);
   const [isPrefer,setIsPrefer] = useState(false);
   const [isCatlog,setIsCatlog] = useState(false);
   const [isPotraits,setIsPotraits] = useState(false);

  if (isPlaying){
     return <Play onBack={() => setIsPlaying(false)} />;
    }
  if (isPrefer){
    return <Prefer onBack={() => setIsPrefer(false)} />;
  }
  if (isCatlog){
    return <Catlog onBack={() => setIsCatlog(false)} />;
  }
  if (isPotraits){
    return <Potraits onBack={() => setIsPotraits(false)} />;
  }
  
  return (
    <div>
   <div className="main-menu">
    <img
        src={landingBg}
        alt="Feed the Cat background"
        className="bg"
    />
    
</div>
     <div  className="menu-btn">

        <button onClick={()=> setIsPlaying(true)}>
    <img src={playBtn} alt="Play" />
    </button>

    <button onClick={()=> setIsPrefer(true)}>
    <img src={preferenceBtn} alt="Preferences" />
  </button>

  <button onClick={()=> setIsCatlog(true)}>
    <img src={catalogueBtn} alt="Catalogue" />
  </button>

  <button onClick={()=> setIsPotraits(true)}>
    <img src={traitsBtn} alt="Paw-traits" />
  </button>
     </div>
      <div className="cat">

    <img
        src={catbody}
        className="cat-body"
        alt="Cat"
    />

    <img
        src={cattail}
        className="cat-tail"
        alt=""
    />

</div>
     </div>
  );
};

export default MainMenu
