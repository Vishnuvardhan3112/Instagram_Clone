// import React, {Component} from "react";

// class LoginPage extends Component{
//     constructor(props) {
//       super(props)
    
//       this.state = {
         
//       }
//     }
//     render(){
//         return(
//             <div>Hello World</div>
//         )
//     }
    
// }
// export default LoginPage;


// import React, {Component} from "react";
// import { Grid } from "@mui/material";

// class LoginPage extends Component{
//     constructor(props) {
//       super(props)
    
//       this.state = {
         
//       }
//     }
//     render(){
//         return(
//             <div>
//                 <Grid container>
//                         <Grid item xs={3}>
//                             Hello
//                         </Grid>
//                         <Grid item xs={6}>
//                             From
//                         </Grid>
//                         <Grid item xs={3}>
//                             Simple learn
//                         </Grid>
//                 </Grid>
//             </div>
//         )
//     }
    
// }
// export default LoginPage;

// import React, { Component } from "react";
// import { Grid } from "@mui/material";

// class LoginPage extends Component {
//   render() {
//     return (
//       <div>
//         <Grid container spacing={9}>
//           <Grid item md={3}>
//             Hello
//           </Grid>
//           <Grid item md={6}>
//             From
//           </Grid>
//           <Grid item md={9}>
//             Simple learn
//           </Grid>
//         </Grid>
//       </div>
//     );
//   }
// }

// export default LoginPage;


// import React, { Component } from "react";
// import { Grid } from "@mui/material";
// import inst_image from '../../Images/Instagram_image.jpg'

// class LoginPage extends Component {
//   render() {
//     return (
//       <div>
//         <Grid container spacing={2}>
//           <Grid item md={3}>
//             Hello
//           </Grid>
//           <Grid item md={6}>
//             <div>
//                 <div>
//                     <img src={inst_image} width="450"/>
//                 </div>
//             </div>
//           </Grid>
//           <Grid item md={9}>
//             Simple learn
//           </Grid>
//         </Grid>
//       </div>
//     );
//   }
// }

// export default LoginPage;


// import React, { Component } from "react";
// import { Grid } from "@mui/material";
// import insta_image from '../../Images/Instagram_image.jpg'
// import insta_logo from '../../Images/Instagram_logo.jpg'

// class LoginPage extends Component {
//   render() {
//     return (
//       <div>
//         <Grid container spacing={2}>
//           <Grid item md={3}>
//             Hello
//           </Grid>
//           <Grid item md={6}>
//             <div>
//                 <div>
//                     <img src={insta_image} width="450"/>
//                 </div>
//             </div>
//                 <div>
//                     <img src={insta_logo} width="150"/>
//                 </div>
//           </Grid>
//           <Grid item md={9}>
//             Simple learn
//           </Grid>
//         </Grid>
//       </div>
//     );
//   }
// }

// export default LoginPage;


// import React, { Component } from "react";
// import { Grid } from "@mui/material";
// import insta_image from '../../Images/Instagram_image.jpg'
// import insta_logo from '../../Images/Instagram_logo.jpg'

// class LoginPage extends Component {
//   render() {
//     return (
//       <div>
//         <Grid container spacing={2}>
//           <Grid item md={3}>
//             Hello
//           </Grid>
//           <Grid item md={6}>
//             <div className="loginpage__main">
//                 <div>
//                     <img src={insta_image} width="450"/>
//                 </div>
//             </div>
//                 <div>
//                     <img src={insta_logo}/>
//                 </div>
//           </Grid>
//           <Grid item md={9}>
//             Simple learn
//           </Grid>
//         </Grid>
//       </div>
//     );
//   }
// }

// export default LoginPage;


// import React, { Component } from "react";
// import { Grid } from "@mui/material";
// import insta_logo from '../../Images/Instagram_logo.jpg'
// import insta_image from '../../Images/Instagram_image.png'
// import './LoginPage.css'

// class LoginPage extends Component {
//   render() {
//     return (
//       <div>
//         <Grid container spacing={2}>
//           <Grid item md={3}>
//             Hello
//           </Grid>
//           <Grid item md={6}>
//             <div className="loginpage__main">
//   <div className="loginpage__rightcomponent">
//     <img className="loginpage__logo" src={insta_image} 
//       alt="Instagram visual"/>
//   </div>
//   <div>
//     <img 
//       src={insta_logo} 
//       alt="Instagram logo" 
//       className="loginpage__image"/>
//   </div>
// </div>
//           </Grid>
//           <Grid item md={9}>
//             Simple learn
//           </Grid>
//         </Grid>
//       </div>
//     );
//   }
// }

// export default LoginPage;



// import React, { Component } from "react";
// import { Grid } from "@mui/material";
// import insta_logo from '../../Images/Instagram_logo.jpg'
// import insta_image from '../../Images/Instagram_image.png'
// import './LoginPage.css'

// class LoginPage extends Component {
//   render() {
//     return (
//       <div>
//         <Grid container spacing={2}>
//           <Grid item md={3}></Grid>
//           <Grid item md={6}>
//             <div className="loginpage__main">
//   <div className="loginpage__rightcomponent">
//     <img className="loginpage__logo" src={insta_image} 
//       alt="Instagram visual"/>
//   </div>
//    <div>
//         <div className="loginpage__signin">
//           <input type="text"/>
//           <input type="password"/>
//         </div>
//   </div>
//   <div>
//     <img src={insta_logo} alt="Instagram logo" 
//       className="loginpage__image"/>
//   </div>
// </div>
//           </Grid>
//           <Grid item md={9}></Grid>
//         </Grid>
//       </div>
//     );
//   }
// }

// export default LoginPage;


// import React, { Component } from "react";
// import { Grid } from "@mui/material";
// import insta_logo from '../../Images/Instagram_logo.jpg';
// import insta_image from '../../Images/Instagram_image.png';
// import './LoginPage.css';

// class LoginPage extends Component {
//   render() {
//     return (
//       <div>
//         <Grid container spacing={2}>
//           <Grid item md={3}></Grid>

//           <Grid item md={6}>
//             <div className="loginpage__main">
              
//               {/* LEFT: Image + Inputs in one container */}
//               <div className="loginpage__leftcomponent">
//                 <img 
//                   className="loginpage__image" 
//                   src={insta_image} 
//                   alt="Instagram visual" 
//                 />

//                 {/* Inputs are inside the same container */}
//                 <div className="loginpage__inputcontainer">
//                   <input type="text" placeholder="Username or Phone number or Email" />
//                   <input type="password" placeholder="Password" />
//                   <button>Log In</button>
//                 </div>
//               </div>

//               {/* RIGHT: Instagram logo */}
//               <div className="loginpage__rightcomponent">
//                 <img 
//                   className="loginpage__logo" 
//                   src={insta_logo} 
//                   alt="Instagram logo" 
//                 />
//               </div>

//             </div>
//           </Grid>

//           <Grid item md={3}></Grid>
//         </Grid>
//       </div>
//     );
//   }
// }

// export default LoginPage;


import React, { Component } from "react";
import { Grid } from "@mui/material";
import insta_logo from '../../Images/Instagram_logo.jpg';
import insta_image from '../../Images/Instagram_image.png';
import './LoginPage.css';
import fb from '../../Images/facebook-logo.png'
import appstore from '../../Images/App_store.png';
import playstore from '../../Images/Google_playstore.png'

class LoginPage extends Component {
  render() {
    return (
      <div>
        <Grid container spacing={2}>
          <Grid item md={3}></Grid>

          <Grid item md={6}>
            <div className="loginpage__main">
              
              {/* LEFT: Image + Inputs in one container */}
              <div className="loginpage__leftcomponent">
                <img 
                  className="loginpage__image" 
                  src={insta_image} 
                  alt="Instagram visual" 
                />

                {/* Inputs are inside the same container */}
                <div className="loginpage__inputcontainer">
                  <input type="text" placeholder="Username or Phone number or Email" />
                  <input type="password" placeholder="Password" />
                  <button>Log In</button>
                </div>
                <div className="login__ordiv">
                  <div className="login__dividor"></div>
                  <div className="login__or">OR</div>
                  <div className="login__dividor"></div>
              </div>
                          <div className="login__fb">
                  <img src={fb} width="15px" style={{ marginRight: "5px" }}/>Login with Facebook</div>
                    <div className="login__forgot">Forgot Password?</div>
                    <div className="loginpage__signupoption">
                    <div className="loginpage_signin">
                      Don't have any account? Sign up
                    </div>
                    <div className="loginpage__downloadSection">
                      Get the App
                    </div>
                </div>  
                <div className="loginpage__option">
                  <div className="badge-wrapper">
                  <img className="loginpage_dwimg" src={appstore} alt="App Store" width="136px"/>
                  </div>
                  <div className="badge-wrapper">
                  <img className="loginpage_dwimg" src={playstore} alt="Play Store" width="136px"/>
                  </div>
                </div>
              </div>          
              {/* RIGHT: Instagram logo */}
              <div className="loginpage__rightcomponent">
                <img 
                  className="loginpage__logo" 
                  src={insta_logo} 
                  alt="Instagram logo"/>
              </div>
            </div>
          </Grid>
          <Grid item md={3}></Grid>
        </Grid>
      </div>
    );
  }
}

export default LoginPage;