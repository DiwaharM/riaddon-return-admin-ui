import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:graphql_flutter/graphql_flutter.dart';
import '../services/graphql_service.dart';

final graphQLClientProvider = Provider<ValueNotifier<GraphQLClient>>((ref) {
  return GraphQLService.initializeClient();
});
