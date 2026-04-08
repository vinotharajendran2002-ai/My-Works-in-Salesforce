import { LightningElement, track } from 'lwc';

export default class ScooterDetails extends LightningElement {
    
    scooters = [
        {
            name: "Activa 125",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa0XtW030mUVdBIzvmcYiZ95JokGqn548Ssw&s",
            details: [
                { label: "Engine", value: "124 cc" },
                { label: "Fuel Capacity", value: "5.3 L" },
                { label: "Brakes", value: "Disc / Drum" },
                { label: "Max Power", value: "8.18 PS @ 6500 RPM" },
                { label: "Weight", value: "111 kg" }
            ]
        },
        {
            name: "Activa 6G",
            img: "https://via.placeholder.com/400?text=Activa+6G",
            details: [
                { label: "Engine", value: "109 cc" },
                { label: "Fuel Capacity", value: "5.3 L" },
                { label: "Brakes", value: "Drum" },
                { label: "Max Power", value: "7.79 PS @ 8000 RPM" },
                { label: "Weight", value: "105 kg" }
            ]
        },
        {
            name: "Dio",
            img: "https://via.placeholder.com/400?text=Dio",
            details: [
                { label: "Engine", value: "109 cc" },
                { label: "Fuel Capacity", value: "5.3 L" },
                { label: "Brakes", value: "Drum" },
                { label: "Max Power", value: "7.65 PS @ 8000 RPM" },
                { label: "Weight", value: "103 kg" }
            ]
        },
        {
            name: "Dio 125",
            img: "https://via.placeholder.com/400?text=Dio+125",
            details: [
                { label: "Engine", value: "124 cc" },
                { label: "Fuel Capacity", value: "5.3 L" },
                { label: "Brakes", value: "Disc / Drum" },
                { label: "Max Power", value: "8.16 PS @ 6500 RPM" },
                { label: "Weight", value: "106 kg" }
            ]
        }
    ];

    @track openModal = false;
    @track selectedScooter = {};

    handleOpenModal(event) {
        const name = event.currentTarget.dataset.name;
        this.selectedScooter = this.scooters.find(sc => sc.name === name);
        this.openModal = true;
    }

    handleCloseModal() {
        this.openModal = false;
    }
}
