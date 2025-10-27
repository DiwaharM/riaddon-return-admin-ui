import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../core/constants/app_constants.dart';
import '../providers/auth_provider.dart';
import '../features/auth/screens/login_screen.dart';
import '../features/dashboard/screens/dashboard_screen.dart';
import '../features/orders/screens/orders_screen.dart';
import '../features/orders/screens/order_details_screen.dart';
import '../features/returns/screens/returns_screen.dart';
import '../features/returns/screens/return_reasons_screen.dart';
import '../features/settings/screens/settings_screen.dart';
import '../features/warehouses/screens/warehouses_screen.dart';
import '../features/shipments/screens/shipments_screen.dart';
import '../features/refunds/screens/refunds_screen.dart';
import '../features/automation/screens/automation_screen.dart';

final appRouterProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authStateProvider);

  return GoRouter(
    initialLocation: AppConstants.routeAuth,
    redirect: (context, state) {
      final isAuthenticated = authState.isAuthenticated;
      final isAuthRoute = state.matchedLocation == AppConstants.routeAuth;

      if (!isAuthenticated && !isAuthRoute) {
        return AppConstants.routeAuth;
      }

      if (isAuthenticated && isAuthRoute) {
        return AppConstants.routeDashboard;
      }

      return null;
    },
    routes: [
      GoRoute(
        path: AppConstants.routeAuth,
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: AppConstants.routeDashboard,
        builder: (context, state) => const DashboardScreen(),
      ),
      GoRoute(
        path: AppConstants.routeOrders,
        builder: (context, state) => const OrdersScreen(),
      ),
      GoRoute(
        path: AppConstants.routeOrderDetails,
        builder: (context, state) {
          final orderId = state.pathParameters['id']!;
          return OrderDetailsScreen(orderId: orderId);
        },
      ),
      GoRoute(
        path: AppConstants.routeReturns,
        builder: (context, state) => const ReturnsScreen(),
      ),
      GoRoute(
        path: AppConstants.routeReturnReasons,
        builder: (context, state) => const ReturnReasonsScreen(),
      ),
      GoRoute(
        path: AppConstants.routeRefunds,
        builder: (context, state) => const RefundsScreen(),
      ),
      GoRoute(
        path: AppConstants.routeWarehouses,
        builder: (context, state) => const WarehousesScreen(),
      ),
      GoRoute(
        path: AppConstants.routeShipments,
        builder: (context, state) => const ShipmentsScreen(),
      ),
      GoRoute(
        path: AppConstants.routeAutomation,
        builder: (context, state) => const AutomationScreen(),
      ),
      GoRoute(
        path: AppConstants.routeSettings,
        builder: (context, state) => const SettingsScreen(),
      ),
    ],
  );
});
