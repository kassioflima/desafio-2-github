import React from 'react';
import { BottonContainer } from './styles.js';

function Botton({onClick}) {
  return (
    <BottonContainer onClick={onClick}>
        Buscar
    </BottonContainer>
  );
}

export default Botton;