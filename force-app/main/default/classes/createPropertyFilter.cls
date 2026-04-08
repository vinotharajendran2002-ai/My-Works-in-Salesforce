public with sharing class createPropertyFilter {

    @AuraEnabled
public static void createLead(Map<String, String> leadInfo) {
    Lead newLead = new Lead();

    String fullName = leadInfo.get('name');
    if (String.isBlank(fullName)) {
        throw new AuraHandledException('Name is required.');
    }
    newLead.LastName = fullName;

    newLead.Email = leadInfo.get('email');
    newLead.Phone = leadInfo.get('phone');

    newLead.Budget_Range__c = leadInfo.get('budgetRange');
    newLead.Property_Type__c = leadInfo.get('propertyType');
    newLead.Property_Location__c = leadInfo.get('propertyLocation');
    newLead.Customer_Location__c = leadInfo.get('customerLocation');

    // IMPORTANT: Set Company field to some value to satisfy required validation
    newLead.Company = 'Individual';  // Default value for person leads

    try {
        insert newLead;
    } catch (Exception e) {
        throw new AuraHandledException('Error creating Lead: ' + e.getMessage());
    }
}

}
