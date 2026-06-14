export const mockData = {
  medications: [
    { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Daily', time: '08:00 AM', taken: true },
    { id: 2, name: 'Atorvastatin', dosage: '20mg', frequency: 'Daily', time: '08:00 PM', taken: false },
    { id: 3, name: 'Vitamin D3', dosage: '2000 IU', frequency: 'Daily', time: '08:00 AM', taken: true },
  ],
  checkups: [
    { id: 1, title: 'Annual Physical', doctor: 'Dr. Sarah Jenkins', date: '2026-07-15', time: '10:00 AM', type: 'Upcoming' },
    { id: 2, title: 'Dental Cleaning', doctor: 'Dr. Emily Chen', date: '2026-06-20', time: '02:00 PM', type: 'Upcoming' },
    { id: 3, title: 'Eye Exam', doctor: 'Dr. Robert Smith', date: '2025-11-10', time: '09:30 AM', type: 'Past' },
  ],
  doctors: [
    { id: 1, name: 'Dr. Sarah Jenkins', specialty: 'Primary Care', phone: '(555) 123-4567', email: 's.jenkins@health.org', address: '123 Medical Pl, Suite 100' },
    { id: 2, name: 'Dr. Emily Chen', specialty: 'Dentist', phone: '(555) 987-6543', email: 'echen@smileclinic.com', address: '456 Dental Way' },
    { id: 3, name: 'Dr. Robert Smith', specialty: 'Optometrist', phone: '(555) 456-7890', email: 'rsmith@visioncenter.com', address: '789 Eye Ave' },
  ],
  illnessHistory: [
    { id: 1, condition: 'Seasonal Flu', startDate: '2025-12-05', endDate: '2025-12-14', symptoms: ['Fever', 'Cough', 'Fatigue'], severity: 'Moderate' },
    { id: 2, condition: 'Sprained Ankle', startDate: '2025-08-20', endDate: '2025-09-10', symptoms: ['Pain', 'Swelling'], severity: 'Mild' },
  ]
};
