import React,{Component} from "react";
import "./Post.css"
import { Avatar } from "@mui/material";
import postimage from '../../Images/Vishnu.jpg'


class Post extends Component{
    constructor(props) {
      super(props)
    
      this.state = {
         
      }
    }
    render(){
        return(
            <div className="post__container">

            <div className="post__container">
                <Avatar className="post__image" src=""/>
                <div className="post__container">Username</div>
            </div>
            <div>
                <img src={postimage} width="610px"/>
            </div>
            <div></div>
            <div></div>              
        </div>
        )
    }
    
}
export default Post;