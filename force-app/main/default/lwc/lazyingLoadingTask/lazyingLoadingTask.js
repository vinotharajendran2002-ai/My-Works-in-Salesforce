import { LightningElement, track } from 'lwc';

import getAccounts from '@salesforce/apex/AccountControllerLazyLoding.getAccounts';

import getTotalAccounts from '@salesforce/apex/AccountControllerLazyLoding.getTotalAccounts';

export default class lazyingLoadingTask extends LightningElement {

    @track accounts = [];  //stores current accounts displayed in the table

     pageNumber = 1;  //tracks current page

   pageSize = 5; //records per page

     totalPages; //will store total number of pages, calculated later


    columns =  [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Phone', fieldName: 'Phone' },
        { label: 'Industry', fieldName: 'Industry' }
    ];


//Runs once when component loads.

    connectedCallback() 
    {
   this.loadTotalRecords();   //calculates total pages.

     this.loadAccounts(); //loads first page of accounts
    }

    // Loading Total Records
    loadTotalRecords() {
        getTotalAccounts().then(result => {    //result → total number of Account records in Salesforce.

            this.totalPages = Math.ceil(result / this.pageSize);  //-->calculates total pages.
        });
    }

    //Loading Accounts
    loadAccounts() {  //Calls getAccounts() Apex method with page number and size.

        getAccounts({ pageSize: this.pageSize, pageNumber: this.pageNumber })

            .then(result =>   
            {
                this.accounts = result; // Replace with current page only
            });
    }

    //Handling Scroll Events


    //event.deltaY → tells scroll direction:
    handleScroll(event) {

        if (event.deltaY > 0 && this.pageNumber < this.totalPages) 
            {
            // Scroll down → next page
            this.pageNumber++;
            this.loadAccounts();

        } 
        else if (event.deltaY < 0 && this.pageNumber > 1) {
            // Scroll up → previous page
            this.pageNumber--;
            this.loadAccounts();
        }
    }
}
