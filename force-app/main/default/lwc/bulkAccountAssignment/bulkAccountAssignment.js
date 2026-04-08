import { LightningElement, track, wire } from 'lwc';

import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';

import getFilteredAccounts from '@salesforce/apex/BulkAssignmentController.getFilteredAccounts';
import getUsers from '@salesforce/apex/BulkAssignmentController.getUsers';
import addAccountTeamMembers from '@salesforce/apex/BulkAssignmentController.addAccountTeamMembers';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class BulkAccountAssignment extends LightningElement {

@track filters = [];
@track accounts = [];

showPopup = false;
filterCount = 0;

selectedAccountIds = [];
selectedUserId;

userOptions = [];
fieldOptions = [];

/* Datatable Columns */

columns = [
{ label: 'Account Name', fieldName: 'Name' },
{ label: 'Industry', fieldName: 'Industry' },
{ label: 'Type', fieldName: 'Type' },
{ label: 'Billing City', fieldName: 'BillingCity' }
];

/* Filter Table */

filterColumns = ['Field','Operator','Value'];


/* Fetch Account Fields Dynamically */

@wire(getObjectInfo, { objectApiName: ACCOUNT_OBJECT })
wiredObjectInfo({ error, data }) {

    if (data) {

        this.fieldOptions = Object.keys(data.fields).map(fieldName => ({
            label: data.fields[fieldName].label,
            value: fieldName
        }));

    } 
    else if (error) {

        console.error('Error fetching fields', error);

    }

}


/* Load Users */

connectedCallback(){

getUsers()
.then(result => {

this.userOptions = result.map(user => {
return {
label: user.Name,
value: user.Id
};
});

})
.catch(error=>{
console.error(error);
});

}


/* Open Popup */

handleAddFilter(){
this.showPopup = true;
}

closePopup(){
this.showPopup = false;
}


/* Save Filter */

saveFilter(event){

const data = event.detail;

this.filterCount++;

const filter = {
id: Date.now(),
number: this.filterCount,
field: data.field,
operator: data.operator,
value: data.value
};

this.filters = [...this.filters, filter];

this.showPopup = false;

}


/* Remove Filters */

handleRemoveFilters(){

this.filters = [];
this.accounts = [];
this.selectedAccountIds = [];
this.selectedUserId = null;

}


/* Apply Filter */

async handleApplyFilter(){

    let conditions = [];

    for(let filter of this.filters){

        if(filter.operator === 'equals')
         {
            conditions.push(filter.field + " = '" + filter.value + "'");
        }
        else if(filter.operator === 'contains')
        {
            conditions.push(filter.field + " LIKE '%" + filter.value + "%'");
        }

    }

    let whereClause = conditions.join(' AND ');

    let result = await getFilteredAccounts({ whereClause: whereClause });

    this.accounts = result;

}

/* Row Selection */

handleRowSelection(event){

const rows = event.detail.selectedRows;

this.selectedAccountIds = rows.map(row => row.Id);

}


/* User Selection */

handleUserChange(event){
this.selectedUserId = event.target.value;
}


/* Assign Accounts */

async handleAssign(){

if(!this.selectedAccountIds.length){

this.showToast('Error','Please select Accounts','error');
return;

}

if(!this.selectedUserId){

this.showToast('Error','Please select a User','error');
return;

}

await addAccountTeamMembers({
accountIds : this.selectedAccountIds,
userId : this.selectedUserId
});

this.showToast('Success','User added to Account Team','success');

}


/* Toast */

showToast(title,message,variant){

const evt = new ShowToastEvent({
title : title,
message : message,
variant : variant
});

this.dispatchEvent(evt);

}

}