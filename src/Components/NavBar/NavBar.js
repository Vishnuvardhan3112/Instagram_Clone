import React,{Component} from "react";
import "./NavBar.css"
import {Grid} from "@mui/material"
import Insta_image from "../../Images/Instagram_image.png"
import home from "../../Images/Instagram_home_button.webp"
import message from "../../Images/Instagram_message_button.jpg"
import find from "../../Images/instagram_search_button.webp"
import react from "../../Images/Instagram_react_button.jpg"
import Avatar from "@mui/material/Avatar"
import dp from "../../Images/Vishnu.jpg"

class NavBar extends Component{
    constructor(props) {
      super(props)
    
      this.state = {
         
      }
    }
    render(){
        return(
            <div>
                <div className="navbar__barcontent">
                    <Grid container spacing={4}>

                        <Grid item md={2}>

                        </Grid>
                        <Grid item md={6}>
                            <img className="navbar__logo" src={Insta_image} width="750px"/>
                                </Grid>
                        <Grid item md={4}>
                            <input type="text" className="navbar__searchBar" placeholder="search"/>
                            </Grid>
                                <Grid item md={3} style={{"display":"flex"}}>
                                    <img className="navbar__img" src={home} alt="home" width="75px"/>
                                    <img className="navbar__img" src={message} alt="message" width="75px"/>
                                    <img className="navbar__img" src={find} alt="find" width="75px"/>
                                    <img className="navbar__img" src={react} alt="react" width="75px"/>
                                    <Avatar src={dp} className="navbar__img" 
                                    style={{"maxHeight":"75px", "maxWidth":"75px"}}/>
                                </Grid>
                                    <Grid item xs={2}>

                                    </Grid>
                        </Grid>
                </div>
            </div>
        )
    }
}

export default NavBar;