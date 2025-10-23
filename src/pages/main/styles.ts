import styled from "@emotion/styled";
import colors from "../../styles/colors";

export const MainContainer = styled.div`
  display: flex;
  padding: 40px 0px;
  background: ${colors.primary02};
  flex-direction: column;
`;
export const InnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  justify-content: center;
  align-items: center;
  width: 800px;
  max-width: 800px;
  margin: 0px auto;
`;
export const TopContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 30px;
`;
export const TextContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;
export const Heading = styled.h1`
  color: ${colors.secondary01};
  font-size: 48px;
  line-height: 125%;
  font-weight: 100;
  letter-spacing: 0px;
`;
export const Title = styled.span`
  color: ${colors.secondary02};
  font-size: 48px;
  line-height: 125%;
  font-weight: bold;
  letter-spacing: 0px;
`;
export const Text = styled.p`
  font-weight: 300;
  color: ${colors.secondary02};
  font-size: 20px;
  line-height: 125%;
  letter-spacing: 0px;
`;
export const BottomContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ImageContainer = styled.div`
  width: 600px;
  height: 360px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;
export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
`;
export const ImagesContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
`;

export const Copyright = styled.small`
  font-size: 12px;
  letter-spacing: 0px;
  // color: ${colors.white};
  font-weight: 100;
  line-height: 125%;
`;
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;
export const Input = styled.input`
  border: none;
  outline: none;
  font-size: 16px;
  width: 421px;
  height: 56px;
  color: ${colors.secondary02};
  line-height: 215%;
  padding-left: 20px;
  border-radius: 28px;
  border: 1px solid ${colors.secondary04};
  &::placeholder {
    color: ${colors.secondary04};
  }
`;
export const Form = styled.form`
  display: flex;
  background-color: transparent;
  align-items: center;
  overflow: hidden;
  gap: 10px;
  justify-content: space-between;
`;
export const Error = styled.i`
  font-size: 12px;
  letter-spacing: 0px;
  color: ${colors.secondary05};
  margin-left: 20px;
  font-decoration: italics;
`;
export const Button = styled.button`
  border-radius: 28px;
  font-size: 16px;
  letter-spacing: 0px;
  line-height: 125%;
  color: ${colors.secondary01};
  font-weight: 500;
  border: none;
  align-items: center;
  justify-content: center;
  display: flex;
  height: 56px;
  cursor: pointer;
  width: 200px;
  z-index: 11;
  color: ${colors.white};
  background-color: ${colors.secondary03};

  &:hover {
    background-color: ${colors.secondary03};
    opacity: 0.75;
  }
`;
