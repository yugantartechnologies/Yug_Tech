import React from 'react';
import { Award } from 'lucide-react';
import AdminInquiryManager from './AdminInquiryManager';
import { INQUIRY_CATEGORIES } from '../services/inquiryService';

export default function AdminInternshipList() {
  return (
    <AdminInquiryManager
      categoryConfig={INQUIRY_CATEGORIES.INTERNSHIP}
      title="Internship Applications"
      subtitle="Applications submitted for IT internship tracks and live project training."
      icon={Award}
      entityHeader="Applicant Name"
      topicHeader="Internship Track"
      detailsHeader="Experience & Notes"
      searchPlaceholder="Search applicant, track, phone..."
      emptyTitle="No Applications Found"
      emptySubtitle="Submitted internship application forms will appear here automatically."
      statusOptions={['New', 'In Review', 'Contacted', 'Scheduled', 'Resolved', 'Closed']}
      csvFilename="yugantar_internships.csv"
      confirmDeleteMessage="Are you sure you want to delete this internship application record?"
    />
  );
}
