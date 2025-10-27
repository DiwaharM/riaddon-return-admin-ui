import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:graphql_flutter/graphql_flutter.dart';
import 'core/theme/app_theme.dart';
import 'routes/app_router.dart';
import 'services/graphql_service.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await initHiveForFlutter();

  runApp(
    const ProviderScope(
      child: RiaddonAdminApp(),
    ),
  );
}

class RiaddonAdminApp extends ConsumerWidget {
  const RiaddonAdminApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final router = ref.watch(appRouterProvider);
    final graphQLClient = ref.watch(graphQLClientProvider);

    return GraphQLProvider(
      client: graphQLClient,
      child: MaterialApp.router(
        title: 'Riaddon Return Admin',
        theme: AppTheme.lightTheme,
        darkTheme: AppTheme.darkTheme,
        themeMode: ThemeMode.light,
        routerConfig: router,
        debugShowCheckedModeBanner: false,
      ),
    );
  }
}
