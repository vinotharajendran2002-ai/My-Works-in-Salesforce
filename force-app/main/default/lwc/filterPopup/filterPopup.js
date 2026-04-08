import { LightningElement, api, track } from 'lwc';

export default class FilterPopup extends LightningElement {

    @api fieldOptions = [];

    selectedField;
    selectedOperator;
    value;

    @track operatorOptions = [];

    // Operator Mapping
    operatorMap = {

        string : [
            { label:'Equals', value:'equals'},
            { label:'Contains', value:'contains'},
            { label:'Starts With', value:'startsWith'}
        ],

        textarea : [
            { label:'Contains', value:'contains'}
        ],

        picklist : [
            { label:'Equals', value:'equals'}
        ],

        double : [
            { label:'Equals', value:'equals'},
            { label:'Greater Than', value:'gt'},
            { label:'Less Than', value:'lt'}
        ],

        integer : [
            { label:'Equals', value:'equals'},
            { label:'Greater Than', value:'gt'},
            { label:'Less Than', value:'lt'}
        ],

        currency : [
            { label:'Equals', value:'equals'},
            { label:'Greater Than', value:'gt'},
            { label:'Less Than', value:'lt'}
        ],

        date : [
            { label:'Equals', value:'equals'},
            { label:'Before', value:'before'},
            { label:'After', value:'after'}
        ],

        datetime : [
            { label:'Equals', value:'equals'},
            { label:'Before', value:'before'},
            { label:'After', value:'after'}
        ],

        boolean : [
            { label:'Equals', value:'equals'}
        ]
    };

    // Field Change
    handleFieldChange(event){

        this.selectedField = event.detail.value;

        const field = this.fieldOptions.find(
            f => f.value === this.selectedField
        );

        if(field){

            const type = field.type;

            this.operatorOptions =
                this.operatorMap[type] || this.operatorMap.string;
        }
    }

    // Operator Change
    handleOperatorChange(event){
        this.selectedOperator = event.detail.value;
    }

    // Value Change
    handleValueChange(event){
        this.value = event.target.value;
    }

    // Cancel
    handleCancel(){
        this.dispatchEvent(new CustomEvent('close'));
    }

    // Save Filter
    handleSave(){

        const detail = {
            field : this.selectedField,
            operator : this.selectedOperator,
            value : this.value
        };

        this.dispatchEvent(
            new CustomEvent('save',{ detail })
        );
    }

}