import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class ApiService {
  // Use your local IP or production URL here
  // For Android emulator, use 10.0.2.2 instead of localhost
  static const String baseUrl = 'http://10.0.2.2:5000/api';

  static Future<String?> getToken() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString('token');
  }

  static Future<void> saveTokens(String token, String refreshToken, Map user) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('token', token);
    await prefs.setString('refreshToken', refreshToken);
    await prefs.setString('user', json.encode(user));
  }

  static Future<void> clearSession() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
  }

  static Future<http.Response> post(String endpoint, Map<String, dynamic> body) async {
    final token = await getToken();
    final response = await http.post(
      Uri.parse('$baseUrl$endpoint'),
      headers: {
        'Content-Type': 'application/json',
        if (token != null) 'Authorization': 'Bearer $token',
      },
      body: json.encode(body),
    );
    return response;
  }

  static Future<http.Response> get(String endpoint) async {
    final token = await getToken();
    final response = await http.get(
      Uri.parse('$baseUrl$endpoint'),
      headers: {
        if (token != null) 'Authorization': 'Bearer $token',
      },
    );
    return response;
  }

  static Future<Map<String, dynamic>> login(String email, String password) async {
    final response = await post('/auth/login', {'email': email, 'password': password});
    final data = json.decode(response.body);
    if (response.statusCode == 200) {
      await saveTokens(data['token'], data['refreshToken'], data['user']);
      return data;
    } else {
      throw Exception(data['error'] ?? 'Login failed');
    }
  }

  static Future<Map<String, dynamic>> register(String name, String email, String password) async {
    final response = await post('/auth/register', {'name': name, 'email': email, 'password': password});
    final data = json.decode(response.body);
    if (response.statusCode == 201) {
      await saveTokens(data['token'], data['refreshToken'], data['user']);
      return data;
    } else {
      throw Exception(data['error'] ?? 'Registration failed');
    }
  }

  static Future<List<dynamic>> getListings() async {
    final response = await get('/listings');
    final data = json.decode(response.body);
    if (response.statusCode == 200) {
      return data['data'];
    } else {
      throw Exception(data['error'] ?? 'Failed to load listings');
    }
  }
}
