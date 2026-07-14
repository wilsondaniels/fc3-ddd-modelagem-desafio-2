import EventDispatcher from "../../@shared/event/event-dispatcher";
import CustomerCreatedEvent from "./customer-created.event";
import CustomerAddressChangedEvent from "./customer-address-changed.event";
import EnviaConsoleLog1Handler from "./handler/envia-console-log-1.handler";
import EnviaConsoleLog2Handler from "./handler/envia-console-log-2.handler";
import EnviaConsoleLogHandler from "./handler/envia-console-log.handler";
import Customer from "../entity/customer";
import Address from "../value-object/address";

describe("Customer events tests", () => {
  it("should register EnviaConsoleLog1Handler for CustomerCreatedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLog1Handler();

    eventDispatcher.register("CustomerCreatedEvent", handler);

    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length
    ).toBe(1);
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0]
    ).toMatchObject(handler);
  });

  it("should register EnviaConsoleLog2Handler for CustomerCreatedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLog2Handler();

    eventDispatcher.register("CustomerCreatedEvent", handler);

    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length
    ).toBe(1);
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0]
    ).toMatchObject(handler);
  });

  it("should register both handlers for CustomerCreatedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length
    ).toBe(2);
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0]
    ).toMatchObject(handler1);
    expect(
      eventDispatcher.getEventHandlers["CustomerCreatedEvent"][1]
    ).toMatchObject(handler2);
  });

  it("should execute both handlers when CustomerCreatedEvent is notified", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();
    const spyHandler1 = jest.spyOn(handler1, "handle");
    const spyHandler2 = jest.spyOn(handler2, "handle");

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    const customerCreatedEvent = new CustomerCreatedEvent({
      id: "123",
      name: "John Doe",
    });

    eventDispatcher.notify(customerCreatedEvent);

    expect(spyHandler1).toHaveBeenCalled();
    expect(spyHandler2).toHaveBeenCalled();
  });

  it("should dispatch CustomerCreatedEvent when creating a new customer", () => {
    const customer = new Customer("123", "John Doe");

    expect(customer.events.length).toBe(1);
    expect(customer.events[0]).toBeInstanceOf(CustomerCreatedEvent);
  });

  it("should register EnviaConsoleLogHandler for CustomerAddressChangedEvent", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"]
    ).toBeDefined();
    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"].length
    ).toBe(1);
    expect(
      eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0]
    ).toMatchObject(handler);
  });

  it("should execute handler when CustomerAddressChangedEvent is notified", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const spyHandler = jest.spyOn(handler, "handle");

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    const address = new Address("Rua 1", 123, "12345-678", "São Paulo");
    const customerAddressChangedEvent = new CustomerAddressChangedEvent({
      id: "123",
      nome: "John Doe",
      endereco: address.toString(),
    });

    eventDispatcher.notify(customerAddressChangedEvent);

    expect(spyHandler).toHaveBeenCalled();
  });

  it("should dispatch CustomerAddressChangedEvent when changing customer address", () => {
    const customer = new Customer("123", "John Doe");
    const address = new Address("Rua 1", 123, "12345-678", "São Paulo");

    customer.changeAddress(address);

    expect(customer.events.length).toBe(2);
    expect(customer.events[1]).toBeInstanceOf(CustomerAddressChangedEvent);
  });

  it("should have correct event data for CustomerAddressChangedEvent", () => {
    const customer = new Customer("123", "John Doe");
    const address = new Address("Rua 1", 123, "12345-678", "São Paulo");

    customer.changeAddress(address);

    const addressChangedEvent = customer.events[1] as CustomerAddressChangedEvent;
    expect(addressChangedEvent.eventData.id).toBe("123");
    expect(addressChangedEvent.eventData.nome).toBe("John Doe");
    expect(addressChangedEvent.eventData.endereco).toBe(address.toString());
  });

  it("should print console logs when handlers execute for CustomerCreatedEvent", () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    const customerCreatedEvent = new CustomerCreatedEvent({
      id: "123",
      name: "John Doe",
    });

    eventDispatcher.notify(customerCreatedEvent);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Esse é o primeiro console.log do evento: CustomerCreated"
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "Esse é o segundo console.log do evento: CustomerCreated"
    );

    consoleSpy.mockRestore();
  });

  it("should print console log with correct format when CustomerAddressChangedEvent handler executes", () => {
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    const address = new Address("Rua 1", 123, "12345-678", "São Paulo");
    const customerAddressChangedEvent = new CustomerAddressChangedEvent({
      id: "123",
      nome: "John Doe",
      endereco: address.toString(),
    });

    eventDispatcher.notify(customerAddressChangedEvent);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Endereço do cliente: 123, John Doe alterado para: Rua 1, 123, 12345-678 São Paulo"
    );

    consoleSpy.mockRestore();
  });
});
