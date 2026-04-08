import { LightningElement, api, track } from 'lwc';
import createReceipt from '@salesforce/apex/ReceiptController.createReceipt';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class receiptModal extends LightningElement {

    @api contactId;   //allows the parent component to send the Contact ID

 amount;
   modeOfPay;
   amountPaidDate;

    modeOptions = [
        { label: 'Cash', value: 'Cash' },
        { label: 'Card', value: 'Card' },
        { label: 'UPI', value: 'UPI' },
        { label: 'Cheque', value: 'Cheque' }
    ];

    handleChange(event) {
    const field = event.target.dataset.field;
    this[field] = event.target.value;
}


    handleCancel() {
        this.dispatchEvent(new CustomEvent('closemodal'));
    }

    handleSubmit() {
        createReceipt({ 
            contactId: this.contactId, 
            amount: this.amount, 
            modeOfPay: this.modeOfPay, 
            amountPaidDate: this.amountPaidDate 
        })
        .then(result => {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Success',
                message: 'Receipt created successfully',
                variant: 'success'
            }));
            this.dispatchEvent(new CustomEvent('closemodal'));
        })
        .catch(error => {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error',
                message: error.body.message,
                variant: 'error'
            }));
        });
    }
}
