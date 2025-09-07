import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  FaTicketAlt,
  FaPlus,
  FaEye,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";
import styles from "./Tickets.module.css";

const Tickets = () => {
  const { isRTL } = useLanguage();

  // Mock ticket data - replace with actual data from API
  const tickets = [
    {
      id: 1,
      title: "Game Purchase Issue",
      description: "Having trouble with my recent game purchase",
      status: "open",
      priority: "high",
      createdAt: "2024-01-15",
      updatedAt: "2024-01-16",
    },
    {
      id: 2,
      title: "Account Recovery",
      description: "Need help recovering my account access",
      status: "in-progress",
      priority: "medium",
      createdAt: "2024-01-10",
      updatedAt: "2024-01-14",
    },
    {
      id: 3,
      title: "Payment Refund Request",
      description: "Request refund for incorrect purchase",
      status: "resolved",
      priority: "low",
      createdAt: "2024-01-05",
      updatedAt: "2024-01-12",
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "open":
        return <FaClock className={styles.statusIcon} />;
      case "in-progress":
        return <FaExclamationTriangle className={styles.statusIcon} />;
      case "resolved":
        return <FaCheckCircle className={styles.statusIcon} />;
      default:
        return <FaClock className={styles.statusIcon} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "open":
        return styles.statusOpen;
      case "in-progress":
        return styles.statusInProgress;
      case "resolved":
        return styles.statusResolved;
      default:
        return styles.statusOpen;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return styles.priorityHigh;
      case "medium":
        return styles.priorityMedium;
      case "low":
        return styles.priorityLow;
      default:
        return styles.priorityMedium;
    }
  };

  return (
    <div className={`${styles.ticketsPage} ${isRTL ? styles.rtl : ""}`}>
      <div className="container">
        {/* Header */}
        <div className={`${styles.header} section-padding`}>
          <div className={`${styles.headerContent} between`}>
            <div className={`${styles.headerLeft} row`}>
              <FaTicketAlt className={styles.headerIcon} />
              <div>
                <h1 className={styles.title}>
                  {isRTL ? "تذاكر الدعم" : "Support Tickets"}
                </h1>
                <p className={styles.subtitle}>
                  {isRTL
                    ? "تتبع وإدارة طلبات الدعم الخاصة بك"
                    : "Track and manage your support requests"}
                </p>
              </div>
            </div>
            <button className={`${styles.newTicketBtn} btn-primary row`}>
              <FaPlus />
              <span>{isRTL ? "تذكرة جديدة" : "New Ticket"}</span>
            </button>
          </div>
        </div>

        {/* Tickets List */}
        <div className={styles.ticketsSection}>
          {tickets.length === 0 ? (
            <div className={`${styles.emptyState} center column`}>
              <div className={styles.emptyIcon}>🎫</div>
              <h3>{isRTL ? "لا توجد تذاكر" : "No Tickets"}</h3>
              <p>
                {isRTL
                  ? "لم تقم بإنشاء أي تذاكر دعم بعد"
                  : "You haven't created any support tickets yet"}
              </p>
              <button className={`${styles.createFirstBtn} btn-primary`}>
                {isRTL ? "إنشاء أول تذكرة" : "Create Your First Ticket"}
              </button>
            </div>
          ) : (
            <div className={styles.ticketsList}>
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className={`${styles.ticketCard} glass-effect`}
                >
                  <div className={`${styles.ticketHeader} between`}>
                    <div className={`${styles.ticketInfo} row`}>
                      <div className={`${styles.ticketId} row`}>
                        <span className={styles.idLabel}>#</span>
                        <span className={styles.idNumber}>{ticket.id}</span>
                      </div>
                      <h3 className={styles.ticketTitle}>{ticket.title}</h3>
                    </div>
                    <div className={`${styles.ticketMeta} row`}>
                      <span
                        className={`${styles.priority} ${getPriorityColor(
                          ticket.priority
                        )}`}
                      >
                        {isRTL
                          ? ticket.priority === "high"
                            ? "عالي"
                            : ticket.priority === "medium"
                            ? "متوسط"
                            : "منخفض"
                          : ticket.priority.charAt(0).toUpperCase() +
                            ticket.priority.slice(1)}
                      </span>
                      <div
                        className={`${styles.status} ${getStatusColor(
                          ticket.status
                        )} row`}
                      >
                        {getStatusIcon(ticket.status)}
                        <span>
                          {isRTL
                            ? ticket.status === "open"
                              ? "مفتوح"
                              : ticket.status === "in-progress"
                              ? "قيد المعالجة"
                              : "مُحلول"
                            : ticket.status.charAt(0).toUpperCase() +
                              ticket.status.replace("-", " ").slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.ticketBody}>
                    <p className={styles.ticketDescription}>
                      {ticket.description}
                    </p>
                  </div>

                  <div className={`${styles.ticketFooter} between`}>
                    <div className={styles.ticketDates}>
                      <span className={styles.dateLabel}>
                        {isRTL ? "تاريخ الإنشاء:" : "Created:"}
                      </span>
                      <span className={styles.dateValue}>
                        {ticket.createdAt}
                      </span>
                      <span className={styles.dateLabel}>
                        {isRTL ? "آخر تحديث:" : "Updated:"}
                      </span>
                      <span className={styles.dateValue}>
                        {ticket.updatedAt}
                      </span>
                    </div>
                    <button className={`${styles.viewBtn} btn-secondary row`}>
                      <FaEye />
                      <span>{isRTL ? "عرض" : "View"}</span>
                    </button>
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

export default Tickets;
