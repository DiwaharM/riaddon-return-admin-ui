import 'package:graphql_flutter/graphql_flutter.dart';
import '../models/user_model.dart';
import 'storage_service.dart';
import 'graphql_service.dart';

class AuthService {
  final GraphQLClient client;

  AuthService(this.client);

  // Login Mutation
  static const String _loginMutation = r'''
    mutation Login($email: String!, $password: String!) {
      login(email: $email, password: $password) {
        success
        message
        token
        user {
          id
          email
          name
          role
          shopId
        }
      }
    }
  ''';

  // Verify OTP Mutation
  static const String _verifyOTPMutation = r'''
    mutation VerifyOTP($email: String!, $otp: String!) {
      verifyOTP(email: $email, otp: $otp) {
        success
        message
        token
        user {
          id
          email
          name
          role
          shopId
        }
      }
    }
  ''';

  // Get Current User Query
  static const String _getCurrentUserQuery = r'''
    query GetCurrentUser {
      getCurrentUser {
        id
        email
        name
        role
        shopId
        createdAt
        updatedAt
      }
    }
  ''';

  Future<AuthResult> login(String email, String password) async {
    try {
      final result = await GraphQLService.executeMutation(
        client: client,
        mutation: _loginMutation,
        variables: {
          'email': email,
          'password': password,
        },
      );

      if (result.hasException) {
        return AuthResult(
          success: false,
          message: result.exception.toString(),
        );
      }

      final data = result.data?['login'];
      if (data == null) {
        return AuthResult(
          success: false,
          message: 'Invalid response from server',
        );
      }

      if (data['success'] == true) {
        final token = data['token'];
        if (token != null) {
          await StorageService.saveUToken(token);
        }

        final userData = data['user'];
        if (userData != null) {
          final user = UserModel.fromJson(userData);
          return AuthResult(
            success: true,
            message: data['message'] ?? 'Login successful',
            user: user,
          );
        }
      }

      return AuthResult(
        success: false,
        message: data['message'] ?? 'Login failed',
      );
    } catch (e) {
      return AuthResult(
        success: false,
        message: e.toString(),
      );
    }
  }

  Future<AuthResult> verifyOTP(String email, String otp) async {
    try {
      final result = await GraphQLService.executeMutation(
        client: client,
        mutation: _verifyOTPMutation,
        variables: {
          'email': email,
          'otp': otp,
        },
      );

      if (result.hasException) {
        return AuthResult(
          success: false,
          message: result.exception.toString(),
        );
      }

      final data = result.data?['verifyOTP'];
      if (data == null) {
        return AuthResult(
          success: false,
          message: 'Invalid response from server',
        );
      }

      if (data['success'] == true) {
        final token = data['token'];
        if (token != null) {
          await StorageService.saveUToken(token);
        }

        final userData = data['user'];
        if (userData != null) {
          final user = UserModel.fromJson(userData);
          return AuthResult(
            success: true,
            message: data['message'] ?? 'OTP verified successfully',
            user: user,
          );
        }
      }

      return AuthResult(
        success: false,
        message: data['message'] ?? 'OTP verification failed',
      );
    } catch (e) {
      return AuthResult(
        success: false,
        message: e.toString(),
      );
    }
  }

  Future<UserModel?> getCurrentUser() async {
    try {
      final result = await GraphQLService.executeQuery(
        client: client,
        query: _getCurrentUserQuery,
      );

      if (result.hasException || result.data == null) {
        return null;
      }

      final userData = result.data?['getCurrentUser'];
      if (userData != null) {
        return UserModel.fromJson(userData);
      }

      return null;
    } catch (e) {
      return null;
    }
  }

  Future<void> logout() async {
    await StorageService.clearAllData();
  }
}

class AuthResult {
  final bool success;
  final String message;
  final UserModel? user;

  AuthResult({
    required this.success,
    required this.message,
    this.user,
  });
}
