# Portfólio de Pedro Coltro

Meu portfólio de desenvolvedor front-end e back-end. Reúne os projetos que construí e conta, em texto, o problema de cada um, as decisões e o resultado.

## O que tem aqui

- **Estudos de caso:** Lock Easy (aluguel de armários escolares), Nima (adoção de pets, meu TCC) e Aurora Colony (hackathon da NASA).
- **Mais projetos:** sites, apps de celular, APIs e projetos em Java.
- **Sistema:** a página `/sistema` mostra as cores, a tipografia e os componentes usados no próprio site.

## Tecnologias

Next.js (App Router), React, TypeScript, Tailwind CSS, Storybook e Vitest.

## Como rodar

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run build` | Gera a versão de produção |
| `npm test` | Roda os testes |
| `npm run lint` | Confere o padrão do código |
| `npm run storybook` | Abre os componentes isolados |

## Onde fica cada coisa

```
src/
  app/          páginas: home, casos e sistema
  components/   componentes de interface e suas stories
  content/      textos e dados dos projetos
```

Para mudar o texto de um projeto, edite os arquivos em `src/content`.

## Acessibilidade e movimento

As animações são feitas em CSS e desligam para quem pede menos movimento no sistema.

## Contato

[LinkedIn](https://www.linkedin.com/in/pedro-coltro) · [GitHub](https://github.com/coltrox)
