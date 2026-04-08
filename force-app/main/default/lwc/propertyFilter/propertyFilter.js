import { LightningElement, track } from 'lwc';
import createLead from '@salesforce/apex/leadApexClass.createLead';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class EmpProperty extends LightningElement {
    @track selectedProperty = null;

    // Section visibility flags
    showApartmentSection = false;
    showVillaSection = false;
    showPlotSection = false;

    // Lead form fields
    leadFirstName = '';
    leadLastName = '';
    leadEmail = '';
    leadPhone = '';
    propertyType = '';
    propertyLocation = '';
    customerLocation = '';

    budgetRange = '';
    preferredLocations = '';

    apartments = [
        { id: 1, name: "Suncity Apartment", location: "Chennai – OMR", facilities: "Gym, Pool", image: "https://housing-images.n7net.in/4f2250e8/d49786f3ffe8c7fb1cf9f12cb5ddd622/v0/medium.jpeg" },
        { id: 2, name: "Greenwood Residency", location: "Chennai – Anna Nagar", facilities: "Club House, Parking", image: "https://www.nrgreenwoods.com/wp-content/uploads/2023/02/NR-Website_project_NR-Orchid-2-1024x683.jpg" },
        { id: 3, name: "Ocean View Apartments", location: "Chennai – Tambaram", facilities: "Swimming Pool, Garden", image: "https://www.shutterstock.com/image-photo/create-vertical-image-external-high-600nw-2503522187.jpg" },
        { id: 4, name: "Sunrise Residency", location: "Chennai – OMR", facilities: "Gym, Security", image: "https://www.shutterstock.com/image-photo/residential-building-public-green-park-260nw-382666645.jpg" }
    ];

    villas = [
        { id: 1, name: "Empire Villa", location: "ECR", facilities: "Private Garden, Parking", image: "https://www.99acres.com/microsite/articles/files/2023/06/What-is-a-villa.jpg" },
        { id: 2, name: "Ocean Breeze Villa", location: "Tambaram", facilities: "Swimming Pool, Gym", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt6Rdbm84ltW8fZnk4O8wj5pi0gAdqESkYgg&s" },
        { id: 3, name: "Palm Grove Villa", location: "Mahabalipuram", facilities: "Private Beach, Garden", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7sVT1sBa8yDyZ0GLqEeeHi6wzoxTuvwbCvQ&s" },
        { id: 4, name: "Sunset Villa", location: "Anna Nagar", facilities: "Terrace, Parking", image: "https://www.shutterstock.com/image-illustration/modern-house-exterior-day-light-260nw-2594770371.jpg" },
        
    ];

    plots = [
        { id: 1, name: "Green Plot", location: "Anna Nagar", facilities: "DTCP Approved", image: "https://www.wordstream.com/wp-content/uploads/2022/10/real-estate-website-examples-feature.jpg" },
        { id: 2, name: "Sunshine Plot", location: "Chennai – OMR", facilities: "Ready for Construction", image: "https://www.shutterstock.com/image-photo/land-plot-management-real-estate-260nw-2154209977.jpg" },
        { id: 3, name: "Hilltop Plot", location: "Tambaram", facilities: "Scenic View, DTCP Approved", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXQLtIs563L1ubDVEcWwL_EpB1EYVqjtlMNw&s" }
    ];

    budgetOptions = ['₹30 Lakhs', '₹40 Lakhs', '₹50 Lakhs', '₹60 Lakhs'];

    showApartments() {
        this.showApartmentSection = true;
        this.showVillaSection = false;
        this.showPlotSection = false;
    }

    showVillas() {
        this.showApartmentSection = false;
        this.showVillaSection = true;
        this.showPlotSection = false;
    }

    showPlots() {
        this.showApartmentSection = false;
        this.showVillaSection = false;
        this.showPlotSection = true;
    }

    openModal(event) {
        const propertyId = event.target.dataset.id;
        const propertyType = event.target.dataset.type;

        switch (propertyType) {
            case 'apartment':
                this.selectedProperty = this.apartments.find(prop => prop.id == propertyId);
                break;
            case 'villa':
                this.selectedProperty = this.villas.find(prop => prop.id == propertyId);
                break;
            case 'plot':
                this.selectedProperty = this.plots.find(prop => prop.id == propertyId);
                break;
            default:
                this.selectedProperty = null;
        }

        this.propertyType = propertyType.charAt(0).toUpperCase() + propertyType.slice(1);
        this.propertyLocation = this.selectedProperty ? this.selectedProperty.location : '';

        this.resetFormInputs(false);

        // Pick a random budget range each time modal opens
        this.budgetRange = this.budgetOptions[Math.floor(Math.random() * this.budgetOptions.length)];

        // Fixed preferred locations
        this.preferredLocations = 'Chennai – OMR, Anna Nagar';
    }

    closeModal() {
        this.selectedProperty = null;
        this.resetFormInputs(true);
    }

    handleFirstName(event) { this.leadFirstName = event.target.value; }
    handleLastName(event) { this.leadLastName = event.target.value; }
    handleEmail(event) { this.leadEmail = event.target.value; }
    handlePhone(event) { this.leadPhone = event.target.value; }
    handleCustomerLocation(event) { this.customerLocation = event.target.value; }
    handlePreferredLocationsChange(event) { this.preferredLocations = event.target.value; }
    handlePropertyLocation(event) { this.propertyLocation = event.target.value; }

    resetFormInputs(resetPicklists = true) {
        this.leadFirstName = '';
        this.leadLastName = '';
        this.leadEmail = '';
        this.leadPhone = '';
        this.customerLocation = '';

        if (resetPicklists) {
            this.propertyType = '';
            this.propertyLocation = '';
            this.budgetRange = '';
            this.preferredLocations = '';
        }
    }

    submitLead() {
        if (!this.leadFirstName || !this.leadLastName || !this.leadEmail || !this.leadPhone) {
            this.showToast('Error', 'Please fill in all required fields (First Name, Last Name, Email, Phone).', 'error');
            return;
        }

        const leadPayload = {
            firstName: this.leadFirstName,
            lastName: this.leadLastName,
            email: this.leadEmail,
            phone: this.leadPhone,
            propertyType: this.propertyType,
            propertyLocation: this.propertyLocation,
            customerLocation: this.customerLocation,
            budgetRange: this.budgetRange,
            preferredLocations: this.preferredLocations
        };

        createLead({ leadInfo: leadPayload })
            .then(() => {
                this.showToast('Success', 'Lead submitted successfully!', 'success');
                this.closeModal();
            })
            .catch(error => {
                const message = error?.body?.message || error.message || 'Unknown error occurred';
                this.showToast('Error submitting lead', message, 'error');
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }
}
