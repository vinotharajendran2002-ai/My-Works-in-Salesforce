public with sharing class ReceiptController {
    @AuraEnabled
    public static Receipt__c createReceipt(Id contactId, Decimal amount, String modeOfPay, Date amountPaidDate) {
        Receipt__c rec = new Receipt__c(
            Contact__c = contactId,
            Amount__c = amount,
            Mode_of_Pay__c = modeOfPay,
            Amount_Paid_Date__c = amountPaidDate
        );
        insert rec;
        return rec;
    }

    @AuraEnabled(cacheable=true)
    public static List<Receipt__c> getReceipts(Id contactId) {
        return [SELECT Id, Name, Amount__c, Mode_of_Pay__c, Amount_Paid_Date__c 
                FROM Receipt__c 
                WHERE Contact__c = :contactId 
                ORDER BY CreatedDate DESC];
    }
}
