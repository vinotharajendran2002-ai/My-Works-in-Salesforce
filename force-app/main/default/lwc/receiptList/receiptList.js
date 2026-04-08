import { LightningElement, api, track } from 'lwc';

export default class receiptList extends LightningElement {

    @api recordId;

    showModal = false;

    openModal() {
        this.showModal = true;
    }

    closeModal() {
        this.showModal = false;
    }
}
