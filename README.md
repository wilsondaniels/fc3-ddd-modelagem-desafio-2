# DDD: Modelagem Tática e Patterns

Projeto de implementação de padrões de Domain Driven Design (DDD) com TypeScript, incluindo Repository, Domain Events e testes automatizados.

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
├ domain/                              # Camada de domínio (entidades, interfaces)
│   ├ @shared/                         # Interfaces compartilhadas
│   │   └ event/                       # Event Dispatcher, interfaces de eventos
│   ├ checkout/                        # Contexto de pedidos (Order, OrderItem)
│   ├ customer/                        # Contexto de clientes
│   │   ├ entity/
│   │   ├ event/                       # Domain Events (CustomerCreatedEvent, CustomerAddressChangedEvent)
│   │   │   └ handler/                 # Event Handlers (EnviaConsoleLog1Handler, EnviaConsoleLog2Handler, EnviaConsoleLogHandler)
│   │   ├ factory/
│   │   ├ repository/
│   │   └ value-object/
│   └ product/                         # Contexto de produtos
│       ├ entity/
│       ├ event/                       # Domain Events (ProductCreatedEvent)
│       │   └ handler/                 # Event Handlers
│       ├ factory/
│       ├ repository/
│       └ service/
└ infrastructure/                      # Camada de infraestrutura (repositórios)
    ├order/
    ├customer/
    └product/
```

## Implementação OrderRepository

A classe `OrderRepository` implementa a interface `OrderRepositoryInterface` com os seguintes métodos:

- **create()**: Persiste uma nova Order no banco de dados
- **update()**: Atualiza uma Order existente
- **find()**: Recupera uma Order pelo ID
- **findAll()**: Recupera todas as Orders

## Domain Events - Desafio 2

Este projeto implementa o padrão **Domain Events** para o agregado **Customer**, permitindo que o sistema reaja a mudanças de estado através de eventos de domínio.

### Eventos Implementados

#### 1. CustomerCreatedEvent
Disparado automaticamente quando um novo Customer é criado.

**Handlers:**
- `EnviaConsoleLog1Handler`: Imprime "Esse é o primeiro console.log do evento: CustomerCreated"
- `EnviaConsoleLog2Handler`: Imprime "Esse é o segundo console.log do evento: CustomerCreated"

#### 2. CustomerAddressChangedEvent
Disparado automaticamente quando o endereço de um Customer é alterado.

**Handler:**
- `EnviaConsoleLogHandler`: Imprime "Endereço do cliente: {id}, {nome} alterado para: {endereco}"

### Como Usar Domain Events

```typescript
import EventDispatcher from "./domain/@shared/event/event-dispatcher";
import Customer from "./domain/customer/entity/customer";
import Address from "./domain/customer/value-object/address";
import EnviaConsoleLog1Handler from "./domain/customer/event/handler/envia-console-log-1.handler";
import EnviaConsoleLog2Handler from "./domain/customer/event/handler/envia-console-log-2.handler";
import EnviaConsoleLogHandler from "./domain/customer/event/handler/envia-console-log.handler";

// Criar dispatcher e registrar handlers
const dispatcher = new EventDispatcher();
dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog1Handler());
dispatcher.register("CustomerCreatedEvent", new EnviaConsoleLog2Handler());
dispatcher.register("CustomerAddressChangedEvent", new EnviaConsoleLogHandler());

// Criar um novo customer (dispara CustomerCreatedEvent automaticamente)
const customer = new Customer("123", "John Doe");

// Trocar endereço (dispara CustomerAddressChangedEvent automaticamente)
const address = new Address("Rua Principal", 123, "12345-678", "São Paulo");
customer.changeAddress(address);

// Recuperar eventos disparados
const events = customer.events;

// Disparar eventos para handlers
events.forEach(event => {
  dispatcher.notify(event); // Executa handlers registrados
});
```

## Tecnologias Utilizadas

- **TypeScript**: Linguagem principal
- **Sequelize**: ORM para persistência de dados
- **SQLite**: Banco de dados para testes
- **Jest**: Framework de testes

## Testes

### Executar Todos os Testes

```bash
npm test
```

### Executar Apenas Testes de Domain Events

```bash
npm test -- src/domain/customer/event/customer.event.spec.ts
```

### Testes de Domain Events

O projeto inclui 11 testes unitários que cobrem:

1. **Registro de Handlers** - Verificar registro correto de handlers
2. **Execução de Handlers** - Validar execução de handlers ao notificar eventos
3. **Disparo de Eventos** - Confirmar que eventos são disparados nos pontos corretos
4. **Validação de Dados** - Verificar integridade dos dados transportados
5. **Formatação de Saída** - Validar console logs com formatação esperada

### Resultado Esperado

```
✓ Test Suites: 37 passed, 37 total
✓ Tests: 140 passed, 140 total
✓ Time: ~2s
```
