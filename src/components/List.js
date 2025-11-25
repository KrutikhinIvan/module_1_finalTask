import { Component } from '../core/Component';

export class List extends Component {
  setup() {
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donates-container';

    // ...

    this.$rootElementTittle = document.createElement('h2');
    this.$rootElementTittle.classList.add('donates-container__title');
    this.$rootElementTittle.textContent = 'Список донатов';
    this.$rootElement.append(this.$rootElementTittle);

    this.$rootElementDonates = document.createElement('div');
    this.$rootElementDonates.classList.add('donates-container__donates');
    this.$rootElement.append(this.$rootElementDonates);

    this.$listContainer = this.$rootElementDonates;

  }

  addItem(item) {
    // ...

    // console.log('item - ', item);
    this.$listContainer.appendChild(item.$rootElement);

  }
}