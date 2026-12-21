import React from 'react';
import { MessageSquare } from 'lucide-react';
import AdminInquiryManager from './AdminInquiryManager';
import { INQUIRY_CATEGORIES } from '../services/inquiryService';

export default function AdminGeneralInquiries() {
  return (
    <AdminInquiryManager
      categoryConfig={INQUIRY_CATEGORIES.CONTACT}
      title="General Contact Messages"
      subtitle='Direct submissions from the "Contact Us" page and website inquiry widgets.'
      icon={MessageSquare}
      entityHeader="Sender Name"
      topicHeader="Subject"
      detailsHeader="Message Content"
      searchPlaceholder="Search sender, email, subject..."
      emptyTitle="No Contact Messages Found"
      emptySubtitle="Incoming general contact queries will appear here automatically."
      statusOptions={['New', 'Contacted', 'Resolved', 'Closed']}
      csvFilename="yugantar_contact_inquiries.csv"
      confirmDeleteMessage="Are you sure you want to delete this contact message?"
    />
  );
}
