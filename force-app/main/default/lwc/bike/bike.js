import { LightningElement, track } from 'lwc';

export default class EmpBikeDetails extends LightningElement {
  @track showModal = false;
  @track selectedBike = {};

  bikes = [
    {
      key: 'hornet',
      name: 'Hornet',
      image: 'https://www.honda2wheelersindia.com/assets/images/cb-hornet-160r-new.png',
      weight: '146 kg',
      engineType: '163 cc, Single-cylinder, 4-stroke, Air-cooled',
      brake: 'Front Disc, Rear Drum',
      fuelCapacity: '12 liters',
      maxPower: '15.09 PS @ 9000 rpm',
      price: '₹1,32,000 (ex-showroom)'
    },
    {
      key: 'shine125',
      name: 'Shine 125',
      image: 'https://www.honda2wheelersindia.com/assets/images/shine-125.png',
      weight: '117 kg',
      engineType: '124 cc, Single-cylinder, 4-stroke, Air-cooled',
      brake: 'Front Disc, Rear Drum',
      fuelCapacity: '10.5 liters',
      maxPower: '10.2 PS @ 7500 rpm',
      price: '₹75,000 (ex-showroom)'
    },
    {
      key: 'unicorn118',
      name: 'Unicorn 118',
      image: 'https://www.honda2wheelersindia.com/assets/images/unicorn-160-new.png',
      weight: '145 kg',
      engineType: '160 cc, Single-cylinder, 4-stroke, Air-cooled',
      brake: 'Front Disc, Rear Drum',
      fuelCapacity: '12 liters',
      maxPower: '15.09 PS @ 9000 rpm',
      price: '₹1,05,000 (ex-showroom)'
    }
  ];

  handleCardClick(event) {
    const bikeKey = event.currentTarget.dataset.key;
    this.selectedBike = this.bikes.find(bike => bike.key === bikeKey);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
}
