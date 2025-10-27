class ReturnModel {
  final String id;
  final String orderId;
  final String orderNumber;
  final String customerName;
  final String returnReason;
  final String status;
  final DateTime createdAt;
  final List<ReturnItemModel> items;
  final String? refundAmount;
  final String? refundStatus;
  final String? notes;

  ReturnModel({
    required this.id,
    required this.orderId,
    required this.orderNumber,
    required this.customerName,
    required this.returnReason,
    required this.status,
    required this.createdAt,
    required this.items,
    this.refundAmount,
    this.refundStatus,
    this.notes,
  });

  factory ReturnModel.fromJson(Map<String, dynamic> json) {
    return ReturnModel(
      id: json['id'] ?? '',
      orderId: json['orderId'] ?? '',
      orderNumber: json['orderNumber'] ?? '',
      customerName: json['customerName'] ?? '',
      returnReason: json['returnReason'] ?? '',
      status: json['status'] ?? '',
      createdAt: DateTime.tryParse(json['createdAt'] ?? '') ?? DateTime.now(),
      items: (json['items'] as List<dynamic>?)
              ?.map((item) => ReturnItemModel.fromJson(item))
              .toList() ??
          [],
      refundAmount: json['refundAmount'],
      refundStatus: json['refundStatus'],
      notes: json['notes'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'orderId': orderId,
      'orderNumber': orderNumber,
      'customerName': customerName,
      'returnReason': returnReason,
      'status': status,
      'createdAt': createdAt.toIso8601String(),
      'items': items.map((item) => item.toJson()).toList(),
      'refundAmount': refundAmount,
      'refundStatus': refundStatus,
      'notes': notes,
    };
  }
}

class ReturnItemModel {
  final String id;
  final String productName;
  final int quantity;
  final String reason;
  final String? condition;

  ReturnItemModel({
    required this.id,
    required this.productName,
    required this.quantity,
    required this.reason,
    this.condition,
  });

  factory ReturnItemModel.fromJson(Map<String, dynamic> json) {
    return ReturnItemModel(
      id: json['id'] ?? '',
      productName: json['productName'] ?? '',
      quantity: json['quantity'] ?? 0,
      reason: json['reason'] ?? '',
      condition: json['condition'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'productName': productName,
      'quantity': quantity,
      'reason': reason,
      'condition': condition,
    };
  }
}

class ReturnReasonModel {
  final String id;
  final String reason;
  final bool allowReturn;
  final bool allowExchange;
  final bool collectPictures;
  final DateTime createdAt;

  ReturnReasonModel({
    required this.id,
    required this.reason,
    required this.allowReturn,
    required this.allowExchange,
    required this.collectPictures,
    required this.createdAt,
  });

  factory ReturnReasonModel.fromJson(Map<String, dynamic> json) {
    return ReturnReasonModel(
      id: json['id'] ?? '',
      reason: json['reason'] ?? '',
      allowReturn: json['allowReturn'] ?? false,
      allowExchange: json['allowExchange'] ?? false,
      collectPictures: json['collectPictures'] ?? false,
      createdAt: DateTime.tryParse(json['createdAt'] ?? '') ?? DateTime.now(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'reason': reason,
      'allowReturn': allowReturn,
      'allowExchange': allowExchange,
      'collectPictures': collectPictures,
      'createdAt': createdAt.toIso8601String(),
    };
  }
}
