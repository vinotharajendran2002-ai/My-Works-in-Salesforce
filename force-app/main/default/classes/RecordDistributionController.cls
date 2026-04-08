public with sharing class RecordDistributionController {

    @AuraEnabled(cacheable=true)
    public static List<String> getFieldNames() {

        List<String> fieldList = new List<String>();

        Map<String, Schema.SObjectField> fieldsMap =
            Schema.SObjectType.Account.fields.getMap();

        for(Schema.SObjectField field : fieldsMap.values()) {
            if(field.getDescribe().isFilterable()) {
                fieldList.add(field.getDescribe().getName());
            }
        }

        fieldList.sort();
        return fieldList;
    }

    @AuraEnabled
    public static List<Account> getAccounts(String whereClause) {

        String query = 'SELECT Id, Name, Industry, AnnualRevenue, NumberOfEmployees FROM Account';

        if(String.isNotBlank(whereClause)) {
            query += ' WHERE ' + whereClause;
        }

        return Database.query(query);
    }

    @AuraEnabled(cacheable=true)
    public static List<User> getAccountUsers() {
        return [
            SELECT Id, Name
            FROM User
            WHERE IsActive = true
            AND Profile.UserLicense.Name = 'Salesforce'
            LIMIT 50
        ];
    }

    @AuraEnabled
    public static void assignAccountsToUser(List<Id> accountIds, Id userId) {

        List<Account> accList = [
            SELECT Id, OwnerId
            FROM Account
            WHERE Id IN :accountIds
        ];

        for(Account acc : accList) {
            acc.OwnerId = userId;
        }

        update accList;
    }
}