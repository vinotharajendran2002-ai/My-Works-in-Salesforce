import { LightningElement, track } from 'lwc';

import getFieldNames from '@salesforce/apex/RecordDistributionController.getFieldNames';
import getAccounts from '@salesforce/apex/RecordDistributionController.getAccounts';
import getAccountUsers from '@salesforce/apex/RecordDistributionController.getAccountUsers';
import assignAccountsToUser from '@salesforce/apex/RecordDistributionController.assignAccountsToUser';

import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class RecordDistributor extends LightningElement {

    @track fieldOptions = [];
    @track records = [];
    @track showDataTable = false;

    @track filter = { field: '', operator: '', value: '' };
    @track filters = [];

    logic = 'AND';

    logicOptions = [
        { label: 'AND', value: 'AND' },
        { label: 'OR', value: 'OR' }
    ];

    operatorOptions = [
        { label: 'Equals', value: '=' },
        { label: 'Not Equal', value: '!=' },
        { label: 'Greater Than', value: '>' },
        { label: 'Less Than', value: '<' }
    ];

    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Industry', fieldName: 'Industry' },
        { label: 'Annual Revenue', fieldName: 'AnnualRevenue', type: 'currency' },
        { label: 'Rating', fieldName: 'Rating', type: 'picklist' }
    ];

    @track userOptions = [];
    @track selectedUser;
    @track selectedRows = [];

    showAssignSection = false;

    connectedCallback() {
        this.loadFields();
        this.loadUsers();
    }

    loadFields() {
        getFieldNames()
            .then(result => {
                this.fieldOptions = result.map(f => ({
                    label: f,
                    value: f
                }));
            })
            .catch(error => console.error(error));
    }

    loadUsers() {
        getAccountUsers()
            .then(result => {
                this.userOptions = result.map(u => ({
                    label: u.Name,
                    value: u.Id
                }));
            })
            .catch(error => console.error(error));
    }

    handleFieldChange(event) {
        this.filter.field = event.detail.value;
    }

    handleOperatorChange(event) {
        this.filter.operator = event.detail.value;
    }

    handleValueChange(event) {
        this.filter.value = event.detail.value;
    }

    handleLogicChange(event) {
        this.logic = event.detail.value;
    }

    addFilter() {
        if (!this.filter.field || !this.filter.operator || !this.filter.value) {
            this.showToast('Error', 'Fill all fields', 'error');
            return;
        }

        this.filters = [...this.filters, { id: Date.now(), ...this.filter }];
        this.filter = { field: '', operator: '', value: '' };

        this.showDataTable = false;
    }

    removeFilter(event) {
        const index = event.currentTarget.dataset.index;
        this.filters.splice(index, 1);
        this.filters = [...this.filters];

        this.showDataTable = false;
    }

    applyFilter() {
        if (this.filters.length === 0) {
            this.showToast('Error', 'Add at least one filter', 'error');
            this.showDataTable = false;
            return;
        }

        let whereClauses = this.filters.map(f => {
            if (!isNaN(f.value)) {
                return `${f.field} ${f.operator} ${f.value}`;
            }
            return `${f.field} ${f.operator} '${f.value}'`;
        });

        let finalWhere = whereClauses.join(` ${this.logic} `);

        getAccounts({ whereClause: finalWhere })
            .then(result => {
                this.records = result;
                this.showDataTable = true;
                this.showAssignSection = false;
            })
            .catch(error => {
                console.error(error);
                this.showDataTable = false;
            });
    }

    handleRowSelection(event) {
        this.selectedRows = event.detail.selectedRows.map(r => r.Id);
        this.showAssignSection = this.selectedRows.length > 0;
    }

    handleUserChange(event) {
        this.selectedUser = event.detail.value;
    }

    assignRecords() {
        if (!this.selectedRows.length || !this.selectedUser) {
            this.showToast('Error', 'Select records and user', 'error');
            return;
        }

        assignAccountsToUser({
            accountIds: this.selectedRows,
            userId: this.selectedUser
        })
        .then(() => {
            this.showToast('Success', 'Records Assigned Successfully', 'success');

            this.selectedRows = [];
            this.selectedUser = null;
            this.showAssignSection = false;
        })
        .catch(error => {
            this.showToast('Error', 'Assignment Failed', 'error');
            console.error(error);
        });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({ title, message, variant })
        );
    }
}