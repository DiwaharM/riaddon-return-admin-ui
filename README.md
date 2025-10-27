# Riaddon Return Admin UI - Mobile

A comprehensive Flutter mobile application for managing e-commerce returns, exchanges, refunds, and order logistics integrated with Shopify.

## Features

- **Authentication** - Secure login with token-based auth
- **Dashboard** - Analytics and return metrics
- **Order Management** - View and manage orders
- **Return Management** - Handle return requests and reasons
- **Exchange Management** - Process product exchanges
- **Refund Processing** - Issue refunds to customers
- **Warehouse Management** - CRUD operations for warehouses
- **Shipment Tracking** - Manage reverse shipments
- **Automation** - Configure automated workflows
- **Settings** - App configuration and preferences

## Tech Stack

- **Flutter** 3.0+
- **Riverpod** - State management
- **GraphQL** - API communication
- **Go Router** - Navigation
- **Shared Preferences** - Local storage
- **Flutter Secure Storage** - Secure token storage

## Architecture

```
lib/
├── core/
│   ├── constants/      # App constants
│   ├── theme/          # App theme and styling
│   ├── utils/          # Utility functions
│   └── widgets/        # Reusable widgets
├── features/           # Feature modules
│   ├── auth/           # Authentication
│   ├── dashboard/      # Dashboard
│   ├── orders/         # Order management
│   ├── returns/        # Return management
│   └── ...
├── models/             # Data models
├── providers/          # Riverpod providers
├── services/           # API services
└── routes/             # App routing
```

## Getting Started

### Prerequisites

- Flutter SDK 3.0 or higher
- Dart SDK 3.0 or higher
- Android Studio / VS Code with Flutter extensions

### Installation

1. Clone the repository:
```bash
git clone https://github.com/DiwaharM/riaddon-return-admin-ui-mobile.git
cd riaddon-return-admin-ui-mobile
```

2. Install dependencies:
```bash
flutter pub get
```

3. Run the app:
```bash
flutter run
```

### Configuration

Update the GraphQL endpoint in `lib/core/constants/api_constants.dart`:

```dart
static const String graphqlEndpoint = 'YOUR_API_ENDPOINT';
```

## Build

### Android
```bash
flutter build apk --release
```

### iOS
```bash
flutter build ios --release
```

### Web
```bash
flutter build web --release
```

## Testing

```bash
flutter test
```

## Backend API

This app connects to the Riaddon Return Admin GraphQL API:
- **Endpoint:** `https://eiwqak3tpd.execute-api.ap-south-1.amazonaws.com/prod`
- **Authentication:** Token-based (utoken, temptoken)
- **Client ID:** Required in headers

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software.

## Contact

For support or questions, please contact the development team.

---

**Generated with Claude Code** 🤖
