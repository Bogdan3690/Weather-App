import styled from 'styled-components';


export const HeaderStyled = styled.header`
  background-color: #fff;

  .container{
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 50px;
    padding: 0 50px;
  }
 
 .nav-list {
  display: none;
}

  .profile {
    display: none;
  }
 

  .container > img {
    width: 34px;
height: 22px;
  }

  button {
    background-color: transparent;
    border: none;
    color: #FFB36C;
    width: 73px;
height: 28px;
border-radius: 10px;
padding-top: 8px;
padding-right: 16px;
padding-bottom: 8px;
padding-left: 16px;
gap: 10px;
  }

  .menu-text {
    display: flex;  
    color: #000000;
font-weight: 500;
font-style: Medium;
font-size: 10px;
  }

  @media (min-width: 768px) {
    .container {
      max-width: 768px;
    }
    
    .profile {
  display: flex;
  gap: 10px;
  align-items: center;
}

    button {
    border: none;
    color: #000000;
    background-color: #FFB36C;
        width: 73px;
height: 28px;
border-radius: 10px;
padding-top: 8px;
padding-right: 16px;
padding-bottom: 8px;
padding-left: 16px;
font-weight: 500;
font-size: 11px;
margin-right: 25px;
  }
    .nav-list {
      display: flex;
      color: #000000;
      gap: 45px;
      list-style: none;
    } 
    
    .nav-item a{
      color: #000000;
font-size: 12px;
text-decoration: none;
    }

    .menu {
      display: none;
    }

}

  @media (min-width: 1200px) {
    .container {
      max-width: 1200px;
    }

    button {
width: 89px;
height: 35px;
padding-top: 10px;
padding-right: 20px;
padding-bottom: 10px;
padding-left: 20px;
font-size: 13px;
margin-right: 27px;
  } 
  }
`;