class AppConstants {
  // App Info
  static const String appName = 'Riaddon Return Admin';
  static const String appVersion = '1.0.0';

  // Route Names
  static const String routeAuth = '/auth';
  static const String routeDashboard = '/dashboard';
  static const String routeOrders = '/orders';
  static const String routeOrderDetails = '/orders/:id';
  static const String routeReturns = '/returns';
  static const String routeReturnReasons = '/return-reasons';
  static const String routeExchanges = '/exchanges';
  static const String routeRefunds = '/refunds';
  static const String routeWarehouses = '/warehouses';
  static const String routeShipments = '/shipments';
  static const String routePlans = '/plans';
  static const String routeSettings = '/settings';
  static const String routeAccount = '/account';
  static const String routeAutomation = '/automation';
  static const String routeNotifications = '/notifications';
  static const String routeWebhooks = '/webhooks';
  static const String routeIntegrations = '/integrations';

  // Error Messages
  static const String errorNetwork = 'Network error. Please check your connection.';
  static const String errorAuth = 'Authentication failed. Please login again.';
  static const String errorGeneric = 'Something went wrong. Please try again.';
  static const String errorTimeout = 'Request timeout. Please try again.';

  // Success Messages
  static const String successLogin = 'Login successful';
  static const String successLogout = 'Logout successful';
  static const String successSave = 'Saved successfully';
  static const String successDelete = 'Deleted successfully';
  static const String successUpdate = 'Updated successfully';

  // Validation Messages
  static const String validationRequired = 'This field is required';
  static const String validationEmail = 'Please enter a valid email';
  static const String validationPhone = 'Please enter a valid phone number';
  static const String validationPassword = 'Password must be at least 6 characters';

  // Date Formats
  static const String dateFormatDisplay = 'MMM dd, yyyy';
  static const String dateTimeFormatDisplay = 'MMM dd, yyyy hh:mm a';
  static const String dateFormatApi = 'yyyy-MM-dd';
}
