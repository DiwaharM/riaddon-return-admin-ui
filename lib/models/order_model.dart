class OrderModel {
  final String id;
  final String orderNumber;
  final String customerName;
  final String customerEmail;
  final double totalAmount;
  final String status;
  final DateTime createdAt;
  final List<OrderItemModel> items;
  final String? trackingNumber;
  final String? notes;

  OrderModel({
    required this.id,
    required this.orderNumber,
    required this.customerName,
    required this.customerEmail,
    required this.totalAmount,
    required this.status,
    required this.createdAt,
    required this.items,
    this.trackingNumber,
    this.notes,
  });

  factory OrderModel.fromJson(Map<String, dynamic> json) {
    return OrderModel(
      id: json['id'] ?? '',
      orderNumber: json['orderNumber'] ?? '',
      customerName: json['customerName'] ?? '',
      customerEmail: json['customerEmail'] ?? '',
      totalAmount: (json['totalAmount'] ?? 0).toDouble(),
      status: json['status'] ?? '',
      createdAt: DateTime.tryParse(json['createdAt'] ?? '') ?? DateTime.now(),
      items: (json['items'] as List<dynamic>?)
              ?.map((item) => OrderItemModel.fromJson(item))
              .toList() ??
          [],
      trackingNumber: json['trackingNumber'],
      notes: json['notes'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'orderNumber': orderNumber,
      'customerName': customerName,
      'customerEmail': customerEmail,
      'totalAmount': totalAmount,
      'status': status,
      'createdAt': createdAt.toIso8601String(),
      'items': items.map((item) => item.toJson()).toList(),
      'trackingNumber': trackingNumber,
      'notes': notes,
    };
  }
}

class OrderItemModel {
  final String id;
  final String productName;
  final String? sku;
  final int quantity;
  final double price;
  final String? imageUrl;

  OrderItemModel({
    required this.id,
    required this.productName,
    this.sku,
    required this.quantity,
    required this.price,
    this.imageUrl,
  });

  factory OrderItemModel.fromJson(Map<String, dynamic> json) {
    return OrderItemModel(
      id: json['id'] ?? '',
      productName: json['productName'] ?? '',
      sku: json['sku'],
      quantity: json['quantity'] ?? 0,
      price: (json['price'] ?? 0).toDouble(),
      imageUrl: json['imageUrl'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'productName': productName,
      'sku': sku,
      'quantity': quantity,
      'price': price,
      'imageUrl': imageUrl,
    };
  }
}
