import { Component } from '../core/Component';

export class ListItem extends Component {
  setup(props) {
    this.state = {
      id: Date.now(),
      date: new Date(),
      amount: props.amount,
    }


    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donate-item';

    // ...

    this.$rootElementDiv = document.createElement('div');
    this.$rootElementDiv.classList.add('donate-item');
    // this.$rootElementDiv.textContent = `${this.state.id} ${this.state.date} ${this.state.amount}`;
    const formattedDate = this.state.date.toLocaleString('ru-RU');
    this.$rootElementDiv.textContent = `${formattedDate} - $${this.state.amount}`;
    this.$rootElement.appendChild(this.$rootElementDiv);

  }
}
