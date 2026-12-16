import React from 'react'
import styled from 'styled-components';

let Container = styled.footer`
background-color: #0b4a35;
color: white;
text-align: center;
font-size: 1.3em;
padding: 20px;
`;

export default function Footer({ text }) {
    return (
        <Container>{text}</Container>
    )
}
