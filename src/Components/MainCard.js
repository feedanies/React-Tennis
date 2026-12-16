import React from 'react'
import styled from 'styled-components';

let Card = styled.div`
background-color: #f3f8f4;
border: 1px solid #e0e8e2;
border-radius: 10px;
width: 30%;
padding: 20px;
text-align: center;
`;

let Icon = styled.div`
font-size: 4em;
`;

let Title = styled.h2`
font-size: 2em;
margin: 10px 0;
`;

let Text = styled.p`
color: #555;
font-size: 1.3em;
`;

export default function MainCard({ feature }) {
    return (
        <Card>
            <Icon>{feature.icon}</Icon>
            <Title>{feature.title}</Title>
            <Text>{feature.text}</Text>
        </Card>
    )
}
