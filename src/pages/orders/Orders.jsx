import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  FaHistory,
  FaEye,
  FaDownload,
  FaShoppingBag,
  FaTruck,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";
import styles from "./Orders.module.css";

const Orders = () => {
  const { isRTL } = useLanguage();

  // Mock orders data - replace with actual data from API
  const orders = [
    {
      id: "ORD-2024-001",
      date: "2024-01-15",
      total: 89.99,
      status: "delivered",
      items: [
        {
          name: "Genshin Impact - Genesis Crystals",
          quantity: 1,
          price: 49.99,
        },
        { name: "Mobile Legends - Diamonds", quantity: 2, price: 19.99 },
      ],
      paymentMethod: "Credit Card",
      deliveryAddress: "123 Main St, City, Country",
    },
    {
      id: "ORD-2024-002",
      date: "2024-01-12",
      total: 29.99,
      status: "processing",
      items: [{ name: "PUBG Mobile - UC", quantity: 1, price: 29.99 }],
      paymentMethod: "PayPal",
      deliveryAddress: "456 Oak Ave, City, Country",
    },
    {
      id: "ORD-2024-003",
      date: "2024-01-08",
      total: 159.97,
      status: "shipped",
      items: [
        { name: "Call of Duty - CP", quantity: 3, price: 39.99 },
        { name: "Free Fire - Diamonds", quantity: 2, price: 19.99 },
      ],
      paymentMethod: "Credit Card",
      deliveryAddress: "789 Pine Rd, City, Country",
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "processing":
        return <FaClock className={styles.statusIcon} />;
      case "shipped":
        return <FaTruck className={styles.statusIcon} />;
      case "delivered":
        return <FaCheckCircle className={styles.statusIcon} />;
      default:
        return <FaClock className={styles.statusIcon} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "processing":
        return styles.statusProcessing;
      case "shipped":
        return styles.statusShipped;
      case "delivered":
        return styles.statusDelivered;
      default:
        return styles.statusProcessing;
    }
  };

  const getStatusText = (status) => {
    if (isRTL) {
      switch (status) {
        case "processing":
          return "قيد المعالجة";
        case "shipped":
          return "تم الشحن";
        case "delivered":
          return "تم التسليم";
        default:
          return "قيد المعالجة";
      }
    } else {
      return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <div className={`${styles.ordersPage} ${isRTL ? styles.rtl : ""}`}>
      <div className="container">
        {/* Header */}
        <div className={`${styles.header} section-padding`}>
          <div className={`${styles.headerContent} between`}>
            <div className={`${styles.headerLeft} row`}>
              <FaHistory className={styles.headerIcon} />
              <div>
                <h1 className={styles.title}>
                  {isRTL ? "طلباتي" : "My Orders"}
                </h1>
                <p className={styles.subtitle}>
                  {isRTL
                    ? "تتبع وإدارة طلباتك السابقة والحالية"
                    : "Track and manage your past and current orders"}
                </p>
              </div>
            </div>
            <div className={styles.statsContainer}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>{orders.length}</span>
                <span className={styles.statLabel}>
                  {isRTL ? "إجمالي الطلبات" : "Total Orders"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className={styles.ordersSection}>
          {orders.length === 0 ? (
            <div className={`${styles.emptyState} center column`}>
              <div className={styles.emptyIcon}>📦</div>
              <h3>{isRTL ? "لا توجد طلبات" : "No Orders"}</h3>
              <p>
                {isRTL
                  ? "لم تقم بأي طلبات بعد"
                  : "You haven't placed any orders yet"}
              </p>
              <button className={`${styles.shopNowBtn} btn-primary`}>
                {isRTL ? "تسوق الآن" : "Shop Now"}
              </button>
            </div>
          ) : (
            <div className={styles.ordersList}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className={`${styles.orderCard} glass-effect`}
                >
                  {/* Order Header */}
                  <div className={`${styles.orderHeader} between`}>
                    <div className={`${styles.orderInfo} row`}>
                      <div className={`${styles.orderId} row`}>
                        <FaShoppingBag className={styles.orderIcon} />
                        <span className={styles.orderNumber}>{order.id}</span>
                      </div>
                      <div className={styles.orderDate}>
                        <span className={styles.dateLabel}>
                          {isRTL ? "تاريخ الطلب:" : "Order Date:"}
                        </span>
                        <span className={styles.dateValue}>{order.date}</span>
                      </div>
                    </div>
                    <div className={`${styles.orderMeta} row`}>
                      <div className={`${styles.orderTotal} column`}>
                        <span className={styles.totalLabel}>
                          {isRTL ? "الإجمالي" : "Total"}
                        </span>
                        <span className={styles.totalAmount}>
                          ${order.total}
                        </span>
                      </div>
                      <div
                        className={`${styles.status} ${getStatusColor(
                          order.status
                        )} row`}
                      >
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className={styles.orderItems}>
                    <h4 className={styles.itemsTitle}>
                      {isRTL ? "العناصر المطلوبة" : "Ordered Items"}
                    </h4>
                    <div className={styles.itemsList}>
                      {order.items.map((item, index) => (
                        <div key={index} className={`${styles.orderItem} row`}>
                          <div className={styles.itemInfo}>
                            <span className={styles.itemName}>{item.name}</span>
                            <span className={styles.itemDetails}>
                              {isRTL
                                ? `الكمية: ${item.quantity}`
                                : `Qty: ${item.quantity}`}
                            </span>
                          </div>
                          <div className={styles.itemPrice}>${item.price}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className={styles.orderDetails}>
                    <div className={`${styles.detailItem} row`}>
                      <span className={styles.detailLabel}>
                        {isRTL ? "طريقة الدفع:" : "Payment Method:"}
                      </span>
                      <span className={styles.detailValue}>
                        {order.paymentMethod}
                      </span>
                    </div>
                    <div className={`${styles.detailItem} row`}>
                      <span className={styles.detailLabel}>
                        {isRTL ? "عنوان التسليم:" : "Delivery Address:"}
                      </span>
                      <span className={styles.detailValue}>
                        {order.deliveryAddress}
                      </span>
                    </div>
                  </div>

                  {/* Order Actions */}
                  <div className={`${styles.orderActions} between`}>
                    <div className={`${styles.actionButtons} row`}>
                      <button
                        className={`${styles.actionBtn} btn-secondary row`}
                      >
                        <FaEye />
                        <span>{isRTL ? "عرض التفاصيل" : "View Details"}</span>
                      </button>
                      <button
                        className={`${styles.actionBtn} btn-secondary row`}
                      >
                        <FaDownload />
                        <span>
                          {isRTL ? "تحميل الفاتورة" : "Download Invoice"}
                        </span>
                      </button>
                    </div>
                    {order.status === "delivered" && (
                      <button className={`${styles.reorderBtn} btn-primary`}>
                        {isRTL ? "إعادة الطلب" : "Reorder"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
