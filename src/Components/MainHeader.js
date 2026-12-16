import React from 'react'
import styled from 'styled-components';

let Container = styled.section`
background-color: #2e6b3a;
background-image: url('/tennis.jpg');
background-size: 1550px auto;
background-position: center;
background-repeat: no-repeat;
padding: 50px 100px;
height: 330px;
`;

let Title = styled.h1`
color: black;
font-size: 4em;
margin: 0;
width: 450px;
`;

let Text = styled.p`
color: black;
font-size: 1.6em;
width: 550px;
`;

let Button = styled.button`
background-color: #c6f35c;
color: black;
font-size: 1.4em;
font-weight: bold;
border: none;
border-radius: 8px;
padding: 15px 40px;
`;

export default function MainHeader({title,text,buttonText}) {
    return (
        <Container>
            <Title>{title}</Title>
            <Text>{text}</Text>
            <Button>{buttonText}</Button>
        </Container>
    )
}
