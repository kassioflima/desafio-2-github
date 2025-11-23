import React from 'react'
import { ItemContainer } from './styles';

function ItemRepo({repo, handleRemoveRepo}) {
  
  const handleRemove = () => {
    handleRemoveRepo(repo.id);
  }

  return (
    <ItemContainer>
        <h3>{repo.name}</h3>
        <p>{repo.full_name}</p>
        <a href="#remove" className="remover" onClick={(e) => { e.preventDefault(); handleRemove(); }}>Remove</a>
        <br />
        <a href={repo.html_url} target='_blank' rel='noreferrer'>Ver repositório</a>
        <hr />
    </ItemContainer>
  )
}
export default ItemRepo;    