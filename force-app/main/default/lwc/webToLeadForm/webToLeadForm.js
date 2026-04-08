import { LightningElement, track } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import LEAD_OBJECT from '@salesforce/schema/Lead';
import FIRSTNAME_FIELD from '@salesforce/schema/Lead.FirstName';
import LASTNAME_FIELD from '@salesforce/schema/Lead.LastName';
import EMAIL_FIELD from '@salesforce/schema/Lead.Email';
import PHONE_FIELD from '@salesforce/schema/Lead.Phone';
import LEADSOURCE_FIELD from '@salesforce/schema/Lead.LeadSource';
import COMPANY_FIELD from '@salesforce/schema/Lead.Company';

export default class LeadForm extends LightningElement {
    @track firstName = '';
    @track lastName = '';
    @track email = '';
    @track phone = '';
    @track yourLocation = '';
    @track leadSource = '';
    @track budgetRange = '';
    @track propertyLocation = '';
    @track propertyType = '';

    // Picklist options
    leadSourceOptions = [
        { label: 'Advertisement', value: 'Advertisement' },
        { label: 'Website', value: 'Website' },
        { label: 'Referral', value: 'Referral' },
        { label: 'Social Media', value: 'Social Media' },
        { label: 'Others', value: 'Others' },
    ];

    budgetRangeOptions = [
        { label: 'Below ₹50 Lakhs', value: 'Below ₹50 Lakhs' },
        { label: '₹50 Lakhs - ₹1 Crore', value: '₹50 Lakhs - ₹1 Crore' },
        { label: '₹1 Crore - ₹2 Crores', value: '₹1 Crore - ₹2 Crores' },
        { label: 'Above ₹2 Crores', value: 'Above ₹2 Crores' },
    ];

    propertyLocationOptions = [
        { label: 'Chennai', value: 'Chennai' },
        { label: 'Coimbatore', value: 'Coimbatore' },
        { label: 'Madurai', value: 'Madurai' },
        { label: 'Trichy', value: 'Trichy' },
        { label: 'Other', value: 'Other' },
    ];

    propertyTypeOptions = [
        { label: 'Apartment', value: 'Apartment' },
        { label: 'Villa', value: 'Villa' },
        { label: 'Plot', value: 'Plot' },
        { label: 'Commercial', value: 'Commercial' },
    ];

    handleChange(event) {
        const field = event.target.dataset.field;
        this[field] = event.target.value;
    }

    handleSubmit() {
        const fields = {};
        fields[FIRSTNAME_FIELD.fieldApiName] = this.firstName;
        fields[LASTNAME_FIELD.fieldApiName] = this.lastName;
        fields[EMAIL_FIELD.fieldApiName] = this.email;
        fields[PHONE_FIELD.fieldApiName] = this.phone;
        fields[LEADSOURCE_FIELD.fieldApiName] = this.leadSource;
        fields[COMPANY_FIELD.fieldApiName] = 'Individual Customer'; // Required field for Lead

        const recordInput = { apiName: LEAD_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then((lead) => {
                alert('Lead created successfully! Record ID: ' + lead.id);
            })
            .catch(error => {
                alert('Error creating lead: ' + JSON.stringify(error.body.message));
            });
    }
}
