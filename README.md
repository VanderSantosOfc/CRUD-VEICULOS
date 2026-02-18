## Funcionalidades
*   - CRUD Completo: Cadastro, consulta, atualização e exclusão de veículos.
*   - Busca: Filtro por marca ou listagem geral.
*   - Ordenação de Preços: Visualização do estoque do maior para o menor preço.
*   - Segurança: Uso de variáveis de ambiente (.env) para proteção de dados.
*   - Ambiente Isolado: Configuração pronta para rodar em containers Docker.
 
## Tecnologias Utilizadas
*   - Front-end: HTML5, CSS3 e JavaScript.
*   - Back-end: Node.js com Express.
*   - Container: Docker & Docker-compose.
*   - Versionamento: Git & GitHub.

## Como rodar o projeto

 Pré-requisitos
*   [Node.js](https://nodejs.org) instalado /  [Docker](https://www.docker.com) instalado.

## Passo a passo
1.  Clone o repositório:
    git clone https://github.com/CRUD-VEICULOS.git

2.  Configure as variáveis de ambiente:
    *   Renomeie o arquivo (.env.example) para (.env).
    *   Preencha as informações necessárias (Admin, password, etc).

3.  Rodando com Docker (Recomendado):
    use o terminal - bash:
    docker-compose up --build

    * O projeto estará disponível em: http://localhost:3002 ou na porta configurada.

4.  Instalando as dependências:
    *   Entre na pasta "backend" e instale as dependências:
        use o terminal - bash:
        npm install
        npm start
        
    *   Abra o arquivo frontend/index.html  no seu navegador.

## Segurança
Este projeto utiliza um arquivo .gitignore para garantir que informações (como chaves de API e credenciais de banco de dados) nunca sejam expostas publicamente.

---
Desenvolvido por [Vander Santos](https://github.com)
