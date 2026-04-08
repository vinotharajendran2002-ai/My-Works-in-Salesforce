public with sharing class AccountControllerLazyLoding {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(Integer pageSize, Integer pageNumber) {
        Integer offsetSize = (pageNumber - 1) * pageSize;

        return [
            SELECT Id, Name, Phone, Industry
            FROM Account
            ORDER BY CreatedDate DESC
            LIMIT :pageSize
            OFFSET :offsetSize
        ];
    }

    @AuraEnabled(cacheable=true)
    public static Integer getTotalAccounts() {
        return [SELECT COUNT() FROM Account];
    }
}
