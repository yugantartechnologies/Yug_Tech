import React from 'react';
import { Briefcase } from 'lucide-react';
import AdminInquiryManager from './AdminInquiryManager';
import { INQUIRY_CATEGORIES } from '../services/inquiryService';

export default function AdminServiceInquiries() {
  return (
    <AdminInquiryManager
      categoryConfig={INQUIRY_CATEGORIES.SERVICE}
      title="Service Inquiries & Quotes"
      subtitle="Client requests for SEO, Digital Marketing, CRM/ERP, Website & App Development."
      icon={Briefcase}
      entityHeader="Client Name"
      topicHeader="Service Requested"
      detailsHeader="Project Scope / Details"
      searchPlaceholder="Search service, client, phone..."
      emptyTitle="No Service Inquiries Found"
      emptySubtitle="Client service quote submissions will appear here automatically."
      statusOptions={['New', 'In Review', 'Contacted', 'Scheduled', 'Resolved', 'Closed']}
      csvFilename="yugantar_service_inquiries.csv"
      confirmDeleteMessage="Are you sure you want to delete this service inquiry record?"
    />
  );
}
