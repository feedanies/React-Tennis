import React from 'react'
import styled from "styled-components";

let Container = styled.header`
background-color: #0b4a35;
padding: 20px 100px;
display: flex;
justify-content: space-between;
align-items: center;
`;

let Logo = styled.h1`
color: white;
font-size: 2em;
margin: 0;
`;

let MenuLink = styled.a`
color: white;
text-decoration: none;
font-size: 1.2em;
margin-left: 40px;
`;

export default function Header({title,links}) {
    return (
        <Container>
            <Logo>🎾 {title}</Logo>

            <nav>
                {
                    links.map((link)=>(
                        <MenuLink key={link.id} href="#">{link.text}</MenuLink>
                    ))
                }
            </nav>
        </Container>
    )
}
