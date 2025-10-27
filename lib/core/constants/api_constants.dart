class ApiConstants {
  // GraphQL API Endpoint
  static const String graphqlEndpoint =
      'https://eiwqak3tpd.execute-api.ap-south-1.amazonaws.com/prod';

  // Shopify API Endpoint
  static const String shopifyEndpoint =
      'https://idaa-apparels.myshopify.com/api/2023-07/graphql.json';

  // Image Upload Service
  static const String imageUploadUrl =
      'https://benujc5aea.execute-api.ap-south-1.amazonaws.com/qa/';

  // S3 Image Storage
  static const String s3ImageUrl =
      'https://toautomation-image.s3.ap-south-1.amazonaws.com';

  // CloudFront Distribution
  static const String cloudFrontUrl =
      'https://d1b11qmy0g03f0.cloudfront.net/';

  // Headers
  static const String headerClientId = 'client-id';
  static const String headerUToken = 'utoken';
  static const String headerTempToken = 'temptoken';

  // Storage Keys
  static const String storageUToken = 'utoken';
  static const String storageTempToken = 'temptoken';
  static const String storageClientId = 'client-id';
  static const String storageUserData = 'user_data';

  // Retry Configuration
  static const int retryLimit = 5;
  static const Duration retryDelay = Duration(seconds: 2);

  // Pagination
  static const int defaultPageSize = 20;
  static const int defaultPageNumber = 1;
}
