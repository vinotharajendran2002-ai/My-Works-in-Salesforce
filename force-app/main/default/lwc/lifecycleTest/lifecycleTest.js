import { LightningElement, wire } from 'lwc';

import getCases from '@salesforce/apex/CaseController.getCases';

export default class CaseList extends LightningElement {

    cases;


    @wire(getCases)
    
    wiredData({ data, error }) {
        if (data) {
            this.cases = data;
        }
    }
}