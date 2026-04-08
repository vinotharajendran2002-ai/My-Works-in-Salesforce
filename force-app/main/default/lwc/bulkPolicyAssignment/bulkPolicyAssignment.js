import { LightningElement, wire } from 'lwc';

import getAccounts from '@salesforce/apex/BulkAssignmentController.getAccountList';
import getSubAgents from '@salesforce/apex/BulkAssignmentController.getActiveUserList';
import assignRecords from '@salesforce/apex/BulkAssignmentController.assignAccountsToUser';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

import { refreshApex } from '@salesforce/apex';

export default class BulkPolicyAssignment extends LightningElement {

    allData = [];
    filteredData = [];
    filters = [];
    userOptions = [];
    fieldOptions = [];
    filterLogic = '';

    selectedAccountRecordIds = [];
    selectedSubAgentUserId;

    showTable = false;
    showAssignSection = false;
    showFilterLogic = false;

    nextFilterNumber = 1;
    wiredAccountResult;

    columns = [
        { label: 'Account Name', fieldName: 'Name' },
        { label: 'Industry', fieldName: 'Industry' },
        { label: 'Type', fieldName: 'Type' },
        { label: 'Rating', fieldName: 'Rating' },
        { label: 'Annual Revenue', fieldName: 'AnnualRevenue' }
    ];

    operatorOptions = [
        { label: '=', value: '=' },
        { label: '!=', value: '!=' },
        { label: '<', value: '<' },
        { label: '>', value: '>' }
    ];

    connectedCallback() {
        this.fieldOptions = this.columns.map(col => ({
            label: col.label,
            value: col.fieldName
        }));
    }

    @wire(getAccounts)
    wiredAccounts(result){
        this.wiredAccountResult = result;
        if(result.data){
            this.allData = result.data;
        }
    }

    @wire(getSubAgents)
    wiredUsers({data}){
        if(data){
            this.userOptions = data.map(user => ({
                label: user.Name,
                value: user.Id
            }));
        }
    }

    addFilter(){
        this.filters = [...this.filters, {
            id: this.nextFilterNumber,
            field: '',
            operator: '',
            value: ''
        }];
        this.nextFilterNumber++;
        this.showFilterLogic = true;
    }

    removeFilter(event){
        const filterId = event.currentTarget.dataset.id;
        this.filters = this.filters.filter(f => f.id != filterId);
        if(this.filters.length === 0){
            this.showFilterLogic = false;
        }
    }

    removeAllFilters(){
        this.filters = [];
        this.filteredData = [];
        this.showTable = false;
        this.filterLogic = '';
        this.showFilterLogic = false;
    }

    handleFieldChange(event){
        const filterId = event.target.dataset.id;
        const selectedField = event.detail.value;
        this.filters.forEach(f => { if(f.id == filterId) f.field = selectedField; });
    }

    handleOperatorChange(event){
        const filterId = event.target.dataset.id;
        const value = event.detail.value;
        this.filters.forEach(f => { if(f.id == filterId) f.operator = value; });
    }

    handleValueChange(event){
        const filterId = event.target.dataset.id;
        const value = event.target.value;
        this.filters.forEach(f => { if(f.id == filterId) f.value = value; });
    }

    handleFilterLogicChange(event){
        this.filterLogic = event.detail.value;
    }

    applyFilters(){
        let filteredRecords = [];

        for(let record of this.allData){
            let isMatching = true;

            for(let filter of this.filters){
                if(!filter.field || !filter.operator || !filter.value) continue;

                console.log();


                let recordValue = record[filter.field] ? record[filter.field].toString().toLowerCase() : '';
                let filterValue = filter.value.toString().toLowerCase();

                // Partial match for '='
                if(filter.operator === '=' && !recordValue.includes(filterValue)) isMatching = false;

                // Partial match for '!='
                if(filter.operator === '!=' && recordValue.includes(filterValue)) isMatching = false;

                // Numeric comparison for '<' and '>'
                if(filter.operator === '<' && recordValue >= filterValue) isMatching = false;
                if(filter.operator === '>' && recordValue <= filterValue) isMatching = false;
            }

            if(isMatching) filteredRecords.push(record);
        }

        this.filteredData = filteredRecords;
        this.showTable = true;
    }

    handleRowSelection(event){
        const selectedRows = event.detail.selectedRows;
        this.selectedAccountRecordIds = selectedRows.map(r => r.Id);
        this.showAssignSection = this.selectedAccountRecordIds.length > 0;
    }

    handleUserSelectionChange(event){
        this.selectedSubAgentUserId = event.detail.value;
    }

    handleAssignRecords(){
        if(!this.selectedSubAgentUserId){
            this.showToastMessage('Error','Please select a user','error');
            return;
        }

        assignRecords({
            selectedAccountIdList: this.selectedAccountRecordIds,
            selectedUserId: this.selectedSubAgentUserId
        })
        .then(() => {
            this.showToastMessage('Success','Records Assigned Successfully','success');
            refreshApex(this.wiredAccountResult);
        })
        .catch(() => {
            this.showToastMessage('Error','Record Assignment Failed','error');
        });
    }

    showToastMessage(title, message, variant){
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }
}