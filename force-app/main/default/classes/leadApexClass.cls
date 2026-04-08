public with sharing class leadApexClass {

    @AuraEnabled
    public static void createLead(Map<String, String> leadInfo) {
        System.debug('Lead Info Received: ' + leadInfo);

        String firstName = leadInfo.get('firstName');
        String lastName = leadInfo.get('lastName');

        if (String.isBlank(lastName)) {
            throw new AuraHandledException('Last Name is required.');
        }

        Lead newLead = new Lead();
        newLead.FirstName = firstName;
        newLead.LastName = lastName;
        newLead.Email = leadInfo.get('email');
        newLead.Phone = leadInfo.get('phone');

        // Convert budget range string to Decimal currency value
        newLead.Budget__c = getBudgetValue(leadInfo.get('budgetRange'));

        newLead.Property_type2__c = leadInfo.get('propertyType');
        newLead.Preferred_Location2__c = leadInfo.get('propertyLocation');
        newLead.Your_Location__c = leadInfo.get('customerLocation');

        // Company is required on Lead
        newLead.Company = 'Individual';

        try {
            insert newLead;
        } catch (Exception e) {
            throw new AuraHandledException('Error creating Lead: ' + e.getMessage());
        }
    }

    // Helper method to convert budget range string to Decimal
    public static Decimal getBudgetValue(String budgetRange) {
        if (budgetRange == null) return null;

        switch on budgetRange {
            when '₹40 Lakhs' {
                return 4000000;
            }
            when '₹60 Lakhs' {
                return 6000000;
            }
            when '₹70 Lakhs' {
                return 7000000;
            }
            when '₹80 Lakhs' {
                return 8000000;
            }
            when '₹1 Crore and Above' {
                return 10000000; // Example value for 1 Crore+
            }
            when else {
                return null;
            }
        }
    }
}
