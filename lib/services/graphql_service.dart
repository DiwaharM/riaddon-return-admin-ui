import 'package:flutter/foundation.dart';
import 'package:graphql_flutter/graphql_flutter.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../core/constants/api_constants.dart';
import 'storage_service.dart';

final graphQLClientProvider = Provider<ValueNotifier<GraphQLClient>>((ref) {
  return GraphQLService.initializeClient();
});

class GraphQLService {
  static ValueNotifier<GraphQLClient> initializeClient() {
    final HttpLink httpLink = HttpLink(
      ApiConstants.graphqlEndpoint,
    );

    final AuthLink authLink = AuthLink(
      getToken: () async {
        final uToken = await StorageService.getUToken();
        final tempToken = await StorageService.getTempToken();
        final clientId = await StorageService.getClientId();

        final headers = <String, String>{};
        if (clientId != null) {
          headers[ApiConstants.headerClientId] = clientId;
        }
        if (uToken != null) {
          headers[ApiConstants.headerUToken] = uToken;
        }
        if (tempToken != null) {
          headers[ApiConstants.headerTempToken] = tempToken;
        }

        return headers.isNotEmpty ? headers.entries.map((e) => '${e.key}: ${e.value}').join(', ') : null;
      },
    );

    final Link link = authLink.concat(httpLink);

    final GraphQLClient client = GraphQLClient(
      cache: GraphQLCache(store: HiveStore()),
      link: link,
      defaultPolicies: DefaultPolicies(
        query: Policies(
          fetch: FetchPolicy.networkOnly,
        ),
        mutate: Policies(
          fetch: FetchPolicy.networkOnly,
        ),
      ),
    );

    return ValueNotifier(client);
  }

  // Helper method to execute queries with retry logic
  static Future<QueryResult> executeQuery({
    required GraphQLClient client,
    required String query,
    Map<String, dynamic>? variables,
    int retryCount = 0,
  }) async {
    try {
      final QueryOptions options = QueryOptions(
        document: gql(query),
        variables: variables ?? {},
        fetchPolicy: FetchPolicy.networkOnly,
      );

      final result = await client.query(options);

      // Handle token updates from response headers
      await _handleTokenUpdates(result);

      if (result.hasException) {
        if (retryCount < ApiConstants.retryLimit) {
          await Future.delayed(ApiConstants.retryDelay);
          return executeQuery(
            client: client,
            query: query,
            variables: variables,
            retryCount: retryCount + 1,
          );
        }
      }

      return result;
    } catch (e) {
      if (retryCount < ApiConstants.retryLimit) {
        await Future.delayed(ApiConstants.retryDelay);
        return executeQuery(
          client: client,
          query: query,
          variables: variables,
          retryCount: retryCount + 1,
        );
      }
      rethrow;
    }
  }

  // Helper method to execute mutations with retry logic
  static Future<QueryResult> executeMutation({
    required GraphQLClient client,
    required String mutation,
    Map<String, dynamic>? variables,
    int retryCount = 0,
  }) async {
    try {
      final MutationOptions options = MutationOptions(
        document: gql(mutation),
        variables: variables ?? {},
        fetchPolicy: FetchPolicy.networkOnly,
      );

      final result = await client.mutate(options);

      // Handle token updates from response headers
      await _handleTokenUpdates(result);

      if (result.hasException) {
        if (retryCount < ApiConstants.retryLimit) {
          await Future.delayed(ApiConstants.retryDelay);
          return executeMutation(
            client: client,
            mutation: mutation,
            variables: variables,
            retryCount: retryCount + 1,
          );
        }
      }

      return result;
    } catch (e) {
      if (retryCount < ApiConstants.retryLimit) {
        await Future.delayed(ApiConstants.retryDelay);
        return executeMutation(
          client: client,
          mutation: mutation,
          variables: variables,
          retryCount: retryCount + 1,
        );
      }
      rethrow;
    }
  }

  static Future<void> _handleTokenUpdates(QueryResult result) async {
    // In a real implementation, you would extract tokens from response headers
    // This is a placeholder for the token refresh logic similar to the React app
    final context = result.context.entry<HttpLinkResponseContext>();
    if (context != null) {
      final headers = context.headers;
      if (headers != null) {
        final uToken = headers[ApiConstants.headerUToken];
        final tempToken = headers[ApiConstants.headerTempToken];

        if (tempToken != null) {
          await StorageService.saveTempToken(tempToken);
        }
        if (uToken != null) {
          await StorageService.saveUToken(uToken);
          await StorageService.removeTempToken();
        }
      }
    }
  }
}
