
import { Route } from "@angular/router";
import { HomeComponent } from "./index/index.component";
import { NavbarComponent } from "./navbar/navbar.component";
import { RegisterComponent } from "./register/register.component";
import { LoginComponent } from "./login/login.component";
import { FeedbackComponent } from "./feedback/feedback.component";
import { AdminloginComponent } from "./adminlogin/adminlogin.component";
import { JproductComponent } from "./jproduct/jproduct.component";
import { JwellaryComponent } from "./jwellary/jwellary.component";
import { VieworderComponent } from "./vieworder/vieworder.component";
import { UpdateproductComponent } from "./updateproduct/updateproduct.component";
import { AboutComponent } from "./about/about.component";
import { ViewfeedbackComponent } from "./viewfeedback/viewfeedback.component"; 
import { CartComponent } from "./cart/cart.component";

import { ShowcartComponent } from "./showcart/showcart.component";
import { CustomerorderComponent } from "./customerorder/customerorder.component";
import { MyorderComponent } from "./myorder/myorder.component";
















export const routes=[{path :'',component:HomeComponent},
{path:'nav',component:NavbarComponent},
{path :'reg',component:RegisterComponent},
{path:'log',component:LoginComponent},
{path:'feed',component:FeedbackComponent},
{path:'Adlogin',component:AdminloginComponent},
{path:'jproduct',component:JproductComponent},
{path:'jwellary',component:JwellaryComponent},
{path:'customerorder',component:CustomerorderComponent},
{path:'vieworder',component:VieworderComponent},
{path:'updateproduct/:pid',component:UpdateproductComponent},
{path:'upproduct/:pid',component:UpdateproductComponent},
{path:'about',component:AboutComponent},
{path:'cart',component:CartComponent},
{path:'showcart',component:ShowcartComponent},
{path:'viewfeedback',component:ViewfeedbackComponent},
{path:'myorder',component:MyorderComponent},


{path:'**',redirectTo:''}
]
