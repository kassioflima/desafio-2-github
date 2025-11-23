import { useState } from 'react';
import { api } from '../services/api.js';
import gitLogo from '../assets/github-logo.png';
import { BottonContainer } from '../components/botton/styles.js';
import Input from '../components/input/index.js';
import ItemRepo from '../components/itemRepo/index.js';
import { Container } from './styles.js';

function App() {

  const [currentRepo, setCurrentRepo] = useState('');
  const [repos, setRepos] = useState([]);

  const handleSearchRepo = async () => {
    try {
      const {data} = await api.get(`repos/${currentRepo}`);
      if(data.id){
        const isExists = repos.find(repo => repo.id === data.id);
        if(!isExists){
          setRepos(prev => [...prev, data]);
          setCurrentRepo('');
        } else {
          alert('Repositório já foi adicionado!');
        }
      }
    } catch (error) {
      alert('Repositório não encontrado! Verifique o formato: usuario/repositorio');
    }
  }

  const handleRemoveRepo = (id) => {
    setRepos(repos.filter(repo => repo.id !== id));
  }

  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="GitHub Logo" />
      <Input value={currentRepo} onChange={e => setCurrentRepo(e.target.value)} />
      <BottonContainer onClick={handleSearchRepo} />
      {repos.map(repo => <ItemRepo key={repo.id} repo={repo} handleRemoveRepo={handleRemoveRepo} />)}
    </Container>
  );
}

export default App;
