import styled from 'styled-components';

export const FooterStyled = styled.footer`
  padding: 28px 0;
  background: #FFB36C;
  color: #fff;

  .container {
    padding: 0 16px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    text-align: center;
  }

  .container > img {
    width: 50px;
height: 34px;
}

  .text {
    color: #000000;
    margin: 0;
    font-size: 13px;
  }

  h3 {
    margin: 0 0 10px;
    font-size: 16px;
  }

  ul {
    display: flex;
    justify-content: center;
    gap: 16px;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  ul img {
    width: 24px;
    height: 24px;
  }

  @media (min-width: 768px) {
    padding: 32px 0;

    .container {
      max-width: 720px;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      text-align: left;
    }
  }

  .container > img {
    width: 58px;
height: 40px;
  }


  @media (min-width: 1200px) {
    padding: 40px 0;

    .container {
      max-width: 1200px;
      display: flex;
      justify-content: start;
      align-items: center;
      gap: 103px;
    }

.container > img {
  margin-left: 150px;
  width: 90px;
height: 62px;
}
  }
`;