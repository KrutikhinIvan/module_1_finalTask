import { Component } from '../core/Component';

export class Form extends Component {
  setup(props) {

  
    this.state = {
      amount: '',
    };

    this.$rootElement = document.createElement('form');
    this.$rootElement.className = 'donate-form';

    // ...
    this.props = props;
    console.log('props - ', props);//---!!!


    this.$inputLabel = document.createElement('label');
    this.$inputLabel.classList.add('donate-form__input-label');
    this.$inputLabel.textContent = 'Введите сумму в $';
    this.$rootElement.append(this.$inputLabel);

    this.$inputLabelInput = document.createElement('input');
    this.$inputLabelInput.classList.add('donate-form__donate-input');
    this.$inputLabelInput.name = 'amount';
    this.$inputLabelInput.type = 'number';
    this.$inputLabelInput.max = '100';
    this.$inputLabelInput.min = '1';
    this.$inputLabelInput.setAttribute('required', '');
    this.$inputLabel.append(this.$inputLabelInput);

    this.$inputButton = document.createElement('button');
    this.$inputButton.classList.add('donate-form__submit-button');
    this.$inputButton.type = 'submit';
    this.$inputButton.textContent = 'Задонатить';

    this.$rootElement.append(this.$inputButton);


    this.$input = this.$inputLabelInput;
    this.$button = this.$inputButton;

    this.handleInput = this.handleInput.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);

    this.$input.addEventListener('input', this.handleInput);
    this.$rootElement.addEventListener('submit', this.handleSubmit);


  }

  get isValid() {
    return this.state.amount > 0 && this.state.amount < 100;
  }


  handleInput(event) {
    // ... 
    // console.log('event - ', event.target.value);

    this.state.amount = event.target.value;
    // console.log('this.state.amount - ', this.state.amount);
    // console.log('isValid() - ', this.isValid);
    this.$button.disabled = !this.isValid;

  }

  handleSubmit(event) {
    // ...

    event.preventDefault();
    if (this.isValid) {
      // console.log('this.state.amount - ', this.state.amount);
      this.props.onSubmit(+this.state.amount);
      this.$input.value = '';
    }

  }
}
