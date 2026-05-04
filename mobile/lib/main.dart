import 'package:flutter/material.dart';
import 'screens/login_screen.dart';
import 'screens/listings_screen.dart';

void main() {
  runApp(HouseListingApp());
}

class HouseListingApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'UY JOY REALTY',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primarySwatch: Colors.indigo,
        fontFamily: 'Roboto',
      ),
      initialRoute: '/login',
      routes: {
        '/login': (context) => LoginScreen(),
        '/listings': (context) => ListingsScreen(),
        // '/register': (context) => RegisterScreen(),
      },
    );
  }
}
