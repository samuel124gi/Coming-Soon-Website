import {
  Heading,
  ImageContainer,
  MainContainer,
  Text,
  TextContainer,
  Image,
  TopContainer,
  BottomContainer,
  Title,
  Footer,
  ImagesContainer,
  Copyright,
  FormContainer,
  Input,
  Button,
  Form,
  Error,
  InnerContainer,
} from "./styles";

import { useForm } from "react-hook-form";
import Logo from "../../assets/icons/logo.svg";
import image from "../../assets/images/illustration-dashboard.png";
import Facebook from "../../assets/icons/facebook.svg";
import Twitter from "../../assets/icons/twitter.svg";
import Instagram from "../../assets/icons/instagram.svg";

const Main = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<{ email: string }>({
    mode: "all",
  });

  function submit() {
    alert("You have succesfully suscribed you will get a notification soon");
  }

  return (
    <MainContainer>
      <InnerContainer>
        <TopContainer>
          <Logo />
          <TextContainer>
            <Heading>
              We are launching <Title>soon!</Title>
            </Heading>
            <Text>Subscribe and get notified</Text>
          </TextContainer>
          <FormContainer>
            <Form onSubmit={handleSubmit(submit)}>
              <Input
                type="email"
                placeholder="Your Email Address"
                {...register("email", {
                  required: {
                    value: true,
                    message: "This field is required",
                  },
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please provide a valid email address",
                  },
                })}
              />
              <Button>Notify Me</Button>
            </Form>
            <Error>{errors.email?.message}</Error>
          </FormContainer>
        </TopContainer>
        <BottomContainer>
          <ImageContainer>
            <Image src={image}></Image>
          </ImageContainer>
          <Footer>
            <ImagesContainer>
              <Facebook /> <Twitter /> <Instagram />
            </ImagesContainer>
            <Copyright>© Copyright Ping. All rights reserved.</Copyright>
          </Footer>
        </BottomContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
