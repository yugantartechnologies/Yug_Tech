import React from 'react';
import { BookOpen } from 'lucide-react';
import AdminInquiryManager from './AdminInquiryManager';
import { INQUIRY_CATEGORIES } from '../services/inquiryService';

export default function AdminCourseInquiries() {
  return (
    <AdminInquiryManager
      categoryConfig={INQUIRY_CATEGORIES.COURSE}
      title="Course Inquiries & Leads"
      subtitle="Student enrollment requests and curriculum inquiries from training program pages."
      icon={BookOpen}
      entityHeader="Student Name"
      topicHeader="Selected Course"
      detailsHeader="Message / Notes"
      searchPlaceholder="Search student, phone, course..."
      emptyTitle="No Course Inquiries Found"
      emptySubtitle="Enrollment requests from course pages will appear here automatically."
      statusOptions={['New', 'Contacted', 'Enrolled', 'Closed']}
      csvFilename="yugantar_course_inquiries.csv"
      confirmDeleteMessage="Are you sure you want to delete this course inquiry record?"
    />
  );
}
