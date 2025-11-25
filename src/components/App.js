import { Component } from '../core/Component';
import { Form } from './Form';
import { List } from './List';
import { ListItem } from './ListItem';

export class App extends Component {
  setup(props) {
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'app';

    // ...

    this.state = {
      total: 0,
      donates: [],
    };

    this.$rootElementHeader = document.createElement('h1');
    this.$rootElementHeader.textContent = 'Итого: $'

    this.$rootElementHeaderSpan = document.createElement('span');
    this.$rootElementHeaderSpan.textContent = this.state.total;
    this.$rootElementHeader.appendChild(this.$rootElementHeaderSpan);

    this.$rootElement.appendChild(this.$rootElementHeader);


    this.$total = this.$rootElementHeaderSpan;
    

    // ...
    this.onItemCreate = this.onItemCreate.bind(this);
    const donateForm = new Form({onSubmit: this.onItemCreate});
    this.$rootElement.appendChild(donateForm.$rootElement);
    const donateList = new List();
    this.$rootElement.appendChild(donateList.$rootElement);
    this.donateList = donateList;//------------
  }

  onItemCreate(amount) {
    // ...
    console.log('amount - ', amount);

    const item = new ListItem({amount: amount});
    console.log(item);
    this.state.donates.push(item);
    this.donateList.addItem(item);
    this.state.total += amount;
    this.$total.textContent = this.state.total;
    
  }
}
