import React from "react";
import styles from "./ContactInfo.module.css";

const ContactInfo = ({ contactData }) => {
  if (!contactData) return null;

  const { contact } = contactData;

  const infoItems = [
    contact.address && {
      icon: "📍",
      title: "Our Office",
      details: contact.address,
    },
    contact.email && {
      icon: "✉️",
      title: "Email Us",
      details: contact.email,
    },
    contact.phone && {
      icon: "📞",
      title: "Call Us",
      details: contact.phone,
    },
    contact.working_hours && {
      icon: "🕒",
      title: "Business Hours",
      details: contact.working_hours,
    },
  ].filter(Boolean); // Remove any falsy values (undefined) from the array

  if (infoItems.length === 0) return null;

  return (
    <div className={styles.contactInfo}>
      {infoItems.map((item, index) => (
        <div key={index} className={styles.infoCard}>
          <div className={styles.icon}>{item.icon}</div>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.details}>{item.details}</p>
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
