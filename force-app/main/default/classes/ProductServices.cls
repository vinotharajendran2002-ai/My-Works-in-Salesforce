public with sharing class ProductServices {

    @AuraEnabled(cacheable=true)
    public static List<ProductWrapper> getProducts(String searchKey) {

        // Prepare HTTP request
        Http http = new Http();
        HttpRequest request = new HttpRequest();
        request.setEndpoint('https://dummyjson.com/products');
        request.setMethod('GET');

        HttpResponse response = http.send(request);

        //Create empty list
        List<ProductWrapper> productList = new List<ProductWrapper>();

        //  Check API response
        if (response.getStatusCode() == 200) {

            // Convert JSON to Map
            Map<String, Object> responseData =
                (Map<String, Object>) JSON.deserializeUntyped(response.getBody());

            //  Get product list
            List<Object> productObjects =
                (List<Object>) responseData.get('products');

            //  Prepare search text
            String searchText = '';
            if (!String.isBlank(searchKey)) {
                searchText = searchKey.trim().toLowerCase();
            }

            //  Loop through products
            for (Object productObject : productObjects) {

                Map<String, Object> productData =
                    (Map<String, Object>) productObject;

                String productTitle =
                    (String) productData.get('title');

                // Check search condition
                if (searchText == '' ||
                    (productTitle != null &&
                     productTitle.toLowerCase().contains(searchText))) {

                    //  Create wrapper
                    ProductWrapper productWrapper = new ProductWrapper();

                    productWrapper.id =
                        String.valueOf(productData.get('id'));

                    productWrapper.title = productTitle;

                    productWrapper.price =
                        String.valueOf(productData.get('price'));

                  

                    // Simple values (easy for beginners)
                    productWrapper.stock = '10';
                    productWrapper.location = 'Warehouse 1';

                    // Add to list
                    productList.add(productWrapper);
                }
            }

        } else {
            //  Error handling
            throw new AuraHandledException(
                'API failed: ' + response.getStatusCode()
            );
        }

        //  Return result
        return productList;
    }

    // Wrapper Class
    public class ProductWrapper {
        @AuraEnabled public String id;
        @AuraEnabled public String title;
        @AuraEnabled public String price;
        @AuraEnabled public String stock;
        @AuraEnabled public String location;
       
    }
}