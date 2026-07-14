# DDD: Implementação de Repository e Testes

Projeto de implementação de padrões de Domain Driven Design (DDD) com TypeScript, focando na camada de infraestrutura e testes automatizados.

## Instalação

### Pré-requisitos
- Node.js (v14 ou superior)
- npm (v6 ou superior)

### Passos

1. Instale as dependências:
```bash
npm install
```

## Executando os Testes

Para rodar os testes e validar a compilação TypeScript:

```bash
npm test
```

Este comando executará:
- Verificação de tipos TypeScript (`tsc --noEmit`)
- Suite de testes Jest

## Estrutura do Projeto

```
src/
├ domain/         # Camada de domínio (entidades, interfaces)
│   ├ @shared/    # Interfaces compartilhadas
│   ├ checkout/   # Contexto de pedidos (Order, OrderItem)
│   ├ customer/   # Contexto de clientes
│   └ product/    # Contexto de produtos
└ infrastructure/ # Camada de infraestrutura (repositórios)
    ├─order/      # Repositório de pedidos
    ├ customer/   # Repositório de clientes
    └ product/    # Repositório de produtos
```

## Implementação OrderRepository

A classe `OrderRepository` implementa a interface `OrderRepositoryInterface` com os seguintes métodos:

- **create()**: Persiste uma nova Order no banco de dados
- **update()**: Atualiza uma Order existente
- **find()**: Recupera uma Order pelo ID
- **findAll()**: Recupera todas as Orders

## Tecnologias Utilizadas

- **TypeScript**: Linguagem principal
- **Sequelize**: ORM para persistência de dados
- **SQLite**: Banco de dados para testes
- **Jest**: Framework de testes
