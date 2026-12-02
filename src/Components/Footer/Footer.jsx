import { FooterStyled } from './Footer.styled';
import instagram from "../../images/ig.png";
import facebook from "../../images/facebook.png";
import whatsapp from "../../images/whatsapp.png";
import logo from "../../images/logo.png";

export const Footer = () => {
    return(
        <FooterStyled>
            <div className="container">
                <img src={logo} alt="logo" />  
                <div>
                    <h3 className='text'>Adress</h3>
                    <p className='text'>Svobody str. 35 Kyiv Ukraine</p>
                </div>
                <div>
                    <h3 className='text'>Contact us</h3>
                    <ul>
                        <li><a href=""><img src={instagram} alt="instagram" /></a></li>
                        <li><a href=""><img src={facebook} alt="facebook" /></a></li>
                        <li><a href=""><img src={whatsapp} alt="whatsapp" /></a></li>
                    </ul>
                </div>
            </div>
        </FooterStyled>
    )
}