public with sharing class task3apexClass {

    @AuraEnabled(cacheable=true)
    public static List<Case> getallCase() {

        return [
            SELECT Id, Name, Status, Priority, Subject, Description
            FROM case
            LIMIT 20
        ];
    }

    }
