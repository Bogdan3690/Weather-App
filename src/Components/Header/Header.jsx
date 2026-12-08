import { HeaderStyled } from './Header.styled';
import { useState } from 'react';
import { Modal } from "../Modal/Modal";
import logo from "../../images/logo.png";
import user from "../../images/user.png";
import vector from "../../images/vector.png";
import { useUser } from '../../context/userContext';




export const Header = () => {

const [isModalOpen, setIsModalOpen] = useState(false);

const {isLoggedIn, logOut, logIn, username} = useUser()
console.log(isLoggedIn)


const openModal = () => {
    setIsModalOpen(true)
}
const closeModal = () => {
    setIsModalOpen(false)
}

    return(
        <HeaderStyled>
            <div className="container">
                <img src={logo} alt="logo" />
                <div className="menu">
                    <p className="menu-text">Menu </p>
                    <img className="menu-icon" src={vector} alt="vector" />
                </div>
                <ul className='nav-list'>
                    <li className='nav-item'><a href="">Who we are</a></li>
                    <li className='nav-item'><a href="../Footer">Contacts</a></li>
                    <li className='nav-item'><a href="">Menu</a></li>
                </ul>
                <div className="profile">
                    {isLoggedIn ? <button onClick={logOut}>Log out</button> : <button onClick={openModal}>Sing Up</button>}
                <img src={user} alt="user" />
                {isLoggedIn && <span>{username}</span>}
                </div>
            </div>

            {isModalOpen && <Modal onClose={closeModal} />}
        </HeaderStyled>
    )
}