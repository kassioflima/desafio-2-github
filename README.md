# Desafio GitHub Wiki - React

Aplicação web desenvolvida em React para buscar e listar repositórios do GitHub utilizando a API pública do GitHub.

## 🚀 Tecnologias Utilizadas

- **React 19.2.0** - Biblioteca JavaScript para construção de interfaces
- **Axios 1.13.2** - Cliente HTTP para realizar requisições à API do GitHub
- **Styled Components 6.1.19** - Biblioteca para estilização de componentes com CSS-in-JS
- **React Scripts 5.0.1** - Configuração e scripts do Create React App

## 📚 Conceitos Aplicados e Aprendidos

### 1. **React Hooks**
- **useState**: Gerenciamento de estado local dos componentes
  - Estado para armazenar o valor do input (`currentRepo`)
  - Estado para armazenar a lista de repositórios (`repos`)

### 2. **Componentização**
- Divisão da aplicação em componentes reutilizáveis:
  - `Input`: Campo de entrada de texto
  - `ItemRepo`: Card de exibição de cada repositório
  - `BottonContainer`: Botão de busca
  - `App`: Componente principal que gerencia o estado

### 3. **Comunicação entre Componentes**
- **Props**: Passagem de dados e funções entre componentes pai e filho
  - Envio de dados do repositório para `ItemRepo`
  - Envio da função `handleRemoveRepo` para permitir remoção

### 4. **Consumo de API REST**
- Integração com a API do GitHub usando Axios
- Endpoint utilizado: `https://api.github.com/repos/{usuario}/{repositorio}`
- Requisições assíncronas com `async/await`

### 5. **Tratamento de Erros**
- Implementação de `try-catch` para capturar erros de requisição
- Feedback ao usuário através de alertas
- Validação de repositórios duplicados

### 6. **Styled Components**
- CSS-in-JS para estilização de componentes
- Criação de componentes estilizados isolados
- Escopo local de estilos evitando conflitos

### 7. **Manipulação de Arrays**
- **map()**: Renderização de lista de repositórios
- **filter()**: Remoção de repositórios da lista
- **find()**: Verificação de duplicatas
- **Spread operator (...)**: Adição de novos itens mantendo imutabilidade

### 8. **Eventos e Handlers**
- `onChange`: Captura de mudanças no input
- `onClick`: Ações de buscar e remover repositórios
- `preventDefault`: Prevenção de comportamento padrão de links

### 9. **Renderização Condicional**
- Renderização dinâmica da lista de repositórios
- Uso de `key` prop para otimização de renderização

## 🛠️ Funcionalidades

- ✅ Buscar repositórios do GitHub por nome (formato: `usuario/repositorio`)
- ✅ Listar repositórios encontrados
- ✅ Exibir informações do repositório (nome, nome completo)
- ✅ Link direto para visualizar o repositório no GitHub
- ✅ Remover repositórios da lista
- ✅ Validação de repositórios duplicados
- ✅ Tratamento de erros (repositório não encontrado)

## 📦 Como Executar

1. Clone o repositório:
```bash
git clone https://github.com/kassioflima/desafio-2-github.git
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:
```bash
npm start
```

4. Acesse no navegador:
```
http://localhost:3000
```

## 📝 Como Usar

1. Digite o nome do repositório no formato `usuario/repositorio` (ex: `facebook/react`)
2. Clique no botão de busca
3. O repositório será adicionado à lista
4. Para remover, clique no link "Remove" do repositório desejado

## 🎯 Aprendizados Principais

- Estruturação de projetos React com componentização adequada
- Gerenciamento de estado com hooks
- Integração com APIs externas
- Boas práticas de tratamento de erros
- Manipulação eficiente de arrays e objetos
- Estilização com CSS-in-JS
- Comunicação entre componentes através de props

---

**Desenvolvido como parte do desafio de aprendizado React** 🚀
