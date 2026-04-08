public with sharing class BulkAssignmentController {

    // Fetch filtered records dynamically for any object
    @AuraEnabled
    public static List<SObject> getFilteredRecords(String objectName, String whereClause){
        Schema.SObjectType sType = Schema.getGlobalDescribe().get(objectName);
        if(sType == null){
            throw new AuraHandledException('Invalid object: ' + objectName);
        }

        Schema.DescribeSObjectResult describe = sType.getDescribe();

        // Pick a display field dynamically
        String fieldName = describe.fields.getMap().containsKey('Name') ? 'Name' :
                           describe.fields.getMap().containsKey('LastName') ? 'LastName' : 'Id';

        String query = 'SELECT Id, ' + fieldName + ' FROM ' + objectName;
        if(String.isNotBlank(whereClause)){
            query += ' WHERE ' + whereClause;
        }

        return Database.query(query);
    }

    // Fetch active users for dropdown
    @AuraEnabled
    public static List<User> getUsers(){
        return [SELECT Id, Name FROM User WHERE IsActive = TRUE ORDER BY Name];
    }

    // Assign selected records to a user
    // For Accounts, we use AccountTeamMember as an example
    @AuraEnabled
    public static void assignRecords(List<Id> recordIds, Id userId, String objectName){
        if(recordIds == null || recordIds.isEmpty()){
            throw new AuraHandledException('No records selected.');
        }
        if(userId == null){
            throw new AuraHandledException('No user selected.');
        }

        // Only Accounts support assignment here
        if(objectName == 'Account'){
            List<AccountTeamMember> teamMembers = new List<AccountTeamMember>();
            for(Id accId : recordIds){
                teamMembers.add(new AccountTeamMember(
                    AccountId = accId,
                    UserId = userId,
                    TeamMemberRole = 'Business User'
                ));
            }
            insert teamMembers;
        } 
        else {
            
           
            System.debug('Assignment only supported for Accounts currently.');
        }
    }
}