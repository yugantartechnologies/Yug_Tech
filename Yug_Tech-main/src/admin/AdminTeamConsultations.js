import React from 'react';
import { PhoneCall } from 'lucide-react';
import AdminInquiryManager from './AdminInquiryManager';
import { INQUIRY_CATEGORIES } from '../services/inquiryService';

export default function AdminTeamConsultations() {
  return (
    <AdminInquiryManager
      categoryConfig={INQUIRY_CATEGORIES.TEAM_CONSULT}
      title="Team Consultation Requests"
      subtitle="Direct phone callback and strategy session requests from website visitors."
      icon={PhoneCall}
      entityHeader="Visitor Name"
      topicHeader="Discussion Topic"
      detailsHeader="Notes & Requirements"
      searchPlaceholder="Search callbacks, phone, topic..."
      emptyTitle="No Callback Requests Found"
      emptySubtitle="Callback requests will appear here in real time."
      statusOptions={['New', 'Contacted', 'Scheduled', 'Resolved', 'Closed']}
      csvFilename="yugantar_team_consultations.csv"
      confirmDeleteMessage="Are you sure you want to delete this consultation record?"
    />
  );
}
