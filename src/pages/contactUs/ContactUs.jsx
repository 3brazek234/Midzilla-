import React, { useEffect, useState } from "react";
import ContactHeader from "../../components/pagesComponent/contact/ContactHeader/ContactHeader";
import ContactInfo from "../../components/pagesComponent/contact/ContactInfo/ContactInfo";
import ContactForm from "../../components/pagesComponent/contact/ContactForm/ContactForm";
import styles from "./contact.module.css";
import { apiCLient } from "../../lib/api-client";
import { CONTACT_API } from "../../utils/constants";

const ContactUs = () => {
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const response = await apiCLient.get(CONTACT_API);
        setContactData(response.data.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load contact information");
        setLoading(false);
      }
    };

    fetchContactData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className={styles.contactPage}>
      <ContactHeader />
      <div className={`${styles.mainContent} container`}>
        <ContactInfo contactData={contactData} />
        <div className={styles.formWrapper}>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
