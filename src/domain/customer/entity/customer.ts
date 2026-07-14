import Address from "../value-object/address";
import EventInterface from "../../@shared/event/event.interface";
import CustomerCreatedEvent from "../event/customer-created.event";
import CustomerAddressChangedEvent from "../event/customer-address-changed.event";

export default class Customer {
  private _id: string;
  private _name: string = "";
  private _address!: Address;
  private _active: boolean = false;
  private _rewardPoints: number = 0;
  private _events: EventInterface[] = [];

  constructor(id: string, name: string) {
    this._id = id;
    this._name = name;
    this.validate();
    this.addEvent(
      new CustomerCreatedEvent({
        id: this._id,
        name: this._name,
      })
    );
  }

  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get rewardPoints(): number {
    return this._rewardPoints;
  }

  get events(): EventInterface[] {
    return this._events;
  }

  addEvent(event: EventInterface): void {
    this._events.push(event);
  }

  validate() {
    if (this._id.length === 0) {
      throw new Error("Id is required");
    }
    if (this._name.length === 0) {
      throw new Error("Name is required");
    }
  }

  changeName(name: string) {
    this._name = name;
    this.validate();
  }

  get Address(): Address {
    return this._address;
  }
  
  changeAddress(address: Address) {
    this._address = address;
    this.addEvent(
      new CustomerAddressChangedEvent({
        id: this._id,
        nome: this._name,
        endereco: address.toString(),
      })
    );
  }

  private changeAddressWithoutEvent(address: Address) {
    this._address = address;
  }

  static loadFromDatabase(id: string, name: string, address: Address, active: boolean, rewardPoints: number): Customer {
    const customer = Object.create(Customer.prototype);
    customer._id = id;
    customer._name = name;
    customer._address = address;
    customer._active = active;
    customer._rewardPoints = rewardPoints;
    customer._events = [];
    return customer;
  }

  isActive(): boolean {
    return this._active;
  }

  activate() {
    if (this._address === undefined) {
      throw new Error("Address is mandatory to activate a customer");
    }
    this._active = true;
  }

  deactivate() {
    this._active = false;
  }

  addRewardPoints(points: number) {
    this._rewardPoints += points;
  }

  set Address(address: Address) {
    this._address = address;
  }
}
