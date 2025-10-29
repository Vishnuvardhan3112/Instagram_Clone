import React,{Component} from "react";
import "./MainContent.css"
import {Grid} from "@mui/material";
import StatusBar from '../StatusBar/StatusBar'
import MainPage from '../MainPage/MainPage'

class MainContent extends Component{
constructor(props) {
  super(props)

  this.state = {
     
  }
}
render(){
    return(
        <div>
            <Grid container>
              <Grid container justifyContent="center">
                  <Grid item md={2}></Grid>
                  {/* <Grid item={2}> className="maincontent__container" */}
                  <div>
                    <StatusBar/>
                    <MainPage/>
                  </div>
                  {/* </Grid> */}
                  <Grid>
                  <Grid item md={2}></Grid>
                  </Grid>
                  <Grid>
                  <Grid item md={2}></Grid>
                  </Grid>
            </Grid>
                  </Grid>
        </div>
    )
}
}

export default MainContent;