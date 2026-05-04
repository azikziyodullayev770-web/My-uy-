class Listing {
  final String id;
  final String title;
  final String description;
  final double price;
  final String location;
  final List<String> images;
  final String creatorName;

  Listing({
    required this.id,
    required this.title,
    required this.description,
    required this.price,
    required this.location,
    required this.images,
    required this.creatorName,
  });

  factory Listing.fromJson(Map<String, dynamic> json) {
    return Listing(
      id: json['_id'] ?? '',
      title: json['title'] ?? '',
      description: json['description'] ?? '',
      price: (json['price'] ?? 0).toDouble(),
      location: json['location'] ?? '',
      images: List<String>.from(json['images'] ?? []),
      creatorName: json['createdBy'] != null ? json['createdBy']['name'] : 'Unknown',
    );
  }
}
