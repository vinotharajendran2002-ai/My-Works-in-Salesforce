import { LightningElement } from 'lwc';
import getProducts from '@salesforce/apex/ProductServices.getProducts';

export default class ProductSearchComponent extends LightningElement {

    products = [];    // It stores the list of products

    searchKey = '';    //Stores user input (product name)
          
    hasSearched = false;

    handleInputChange(event) 
    {
        this.searchKey = event.target.value;
    }



    handleFetchProducts() 
    {
        getProducts({ searchKey: this.searchKey })
            .then(result => 
            {
                this.products = result || [];
                this.hasSearched = true;
            })
            .catch(error =>
         {
                console.error(error);
                this.products = [];
                this.hasSearched = true;
            });
    }


    handleReset()  //Reset the Component
    {
        this.searchKey = '';
        this.products = [];
        this.hasSearched = false;

        const input = this.template.querySelector('lightning-input');
        if (input) 
        {
            input.value = '';
        }
    }

    get noProducts() 
    {
    if (this.hasSearched && this.products.length === 0) {
        return true;
    }
     else 
    {
        return false;
    }
}
}