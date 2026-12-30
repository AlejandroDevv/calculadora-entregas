# Calculadora de Lucro por Rota de Entrega

Projeto voltado para motoristas que entregam compras online.
Com a calculadora, o entregador registra cada dia de rota e acompanha o lucro (valor recebido menos o gasto com combustível), os quilômetros rodados, a quantidade de pacotes e o lucro por km.

[Acesse o projeto](https://calculadora-entregas-inky.vercel.app/)

![Tela da calculadora com dias cadastrados](docs/imagem-projeto.png)

## Funcionalidades
- Cadastrar cada dia de rota (data, cidade, km, gasto com combustível, pacotes e valor recebido)
- Sugerir e validar cidades de São Paulo com a API do IBGE
- Avisar quando há campos vazios e confirmar o cadastro ou a exclusão
- Excluir um dia cadastrado
- Ver o lucro de cada dia e o lucro total
- Acompanhar km rodados, total de pacotes e lucro por km
- Filtrar os dias por mês
- Manter os dados salvos no navegador, mesmo após recarregar a página

## Tecnologias
- React
- TypeScript
- Vite
- Tailwind CSS
- React-Toastify
- API de Localidades do IBGE
- localStorage
- Vercel

## Como rodar o projeto

É preciso ter o Node.js e o Git instalados.

1. Clone o repositório:
```bash
git clone https://github.com/AlejandroDevv/calculadora-entregas.git
```

2. Entre na pasta do projeto:
```bash
cd calculadora-entregas
```

3. Instale as dependências:
```bash
npm install
```

4. Inicie o servidor local:
```bash
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal.

## O que aprendi
Durante a construção deste projeto, pude entender melhor:

- **useState:** guarda o estado do componente, com um valor inicial, e ao ser atualizado faz o React redesenhar a tela.
- **useEffect:** sincroniza o componente com sistemas externos, como a API de localidades do IBGE e o localStorage.
- **Props:** passam dados e funções de um componente pai para os filhos.
- **Interface (TypeScript):** define o formato dos dados e das props.
- **Métodos de array:** map para listar os dias, filter para excluir e filtrar por mês, e reduce para somar os totais.
- **Deploy:** gerar o build e publicar o projeto na Vercel.