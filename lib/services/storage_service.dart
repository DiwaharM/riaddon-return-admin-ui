import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../core/constants/api_constants.dart';

class StorageService {
  static const FlutterSecureStorage _secureStorage = FlutterSecureStorage();

  // Secure Storage for tokens
  static Future<void> saveUToken(String token) async {
    await _secureStorage.write(
      key: ApiConstants.storageUToken,
      value: token,
    );
  }

  static Future<String?> getUToken() async {
    return await _secureStorage.read(key: ApiConstants.storageUToken);
  }

  static Future<void> removeUToken() async {
    await _secureStorage.delete(key: ApiConstants.storageUToken);
  }

  static Future<void> saveTempToken(String token) async {
    await _secureStorage.write(
      key: ApiConstants.storageTempToken,
      value: token,
    );
  }

  static Future<String?> getTempToken() async {
    return await _secureStorage.read(key: ApiConstants.storageTempToken);
  }

  static Future<void> removeTempToken() async {
    await _secureStorage.delete(key: ApiConstants.storageTempToken);
  }

  static Future<void> saveClientId(String clientId) async {
    await _secureStorage.write(
      key: ApiConstants.storageClientId,
      value: clientId,
    );
  }

  static Future<String?> getClientId() async {
    return await _secureStorage.read(key: ApiConstants.storageClientId);
  }

  // Shared Preferences for non-sensitive data
  static Future<void> saveUserData(String userData) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(ApiConstants.storageUserData, userData);
  }

  static Future<String?> getUserData() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString(ApiConstants.storageUserData);
  }

  static Future<void> clearAllData() async {
    await _secureStorage.deleteAll();
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
  }

  static Future<bool> isLoggedIn() async {
    final token = await getUToken();
    return token != null && token.isNotEmpty;
  }
}
