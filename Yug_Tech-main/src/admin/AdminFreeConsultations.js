import React from 'react';
import { CalendarCheck } from 'lucide-react';
import AdminInquiryManager from './AdminInquiryManager';
import { INQUIRY_CATEGORIES } from '../services/inquiryService';

export default function AdminFreeConsultations() {
  return (
    <AdminInquiryManager
      categoryConfig={INQUIRY_CATEGORIES.FREE_CONSULT}
      title="Free Consultation Requests"
      subtitle='Submissions from "Book Free Consultation" modals and landing page lead forms.'
      icon={CalendarCheck}
      entityHeader="Client / Visitor"
      topicHeader="Topic & Preferred Date"
      detailsHeader="Requirements / Details"
      searchPlaceholder="Search client, business, phone, service..."
      emptyTitle="No Consultation Requests Found"
      emptySubtitle='Submissions from "Book Free Consultation" buttons across the website will appear here.'
      statusOptions={['New', 'Contacted', 'Scheduled', 'Completed', 'Cancelled']}
      csvFilename="yugantar_free_consultations.csv"
      confirmDeleteMessage="Are you sure you want to delete this consultation request?"
    />
  );
}
