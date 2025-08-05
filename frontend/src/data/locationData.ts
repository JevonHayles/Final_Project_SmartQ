/**
 * @fileoverview Location data for parish and branch selection
 * @description Contains all geographic and service data for the government
 * facilities system including parishes, branches, services, and time slots.
 */

/** Parish/region information */
export interface Parish {
  /** Unique parish identifier */
  id: string;
  /** Parish name */
  name: string;
}

/** Government office branch information */
export interface Branch {
  /** Unique branch identifier */
  id: string;
  /** Branch name */
  name: string;
  /** ID of the parish this branch belongs to */
  parishId: string;
  /** Physical address of the branch */
  address: string;
  /** Contact phone number */
  phone: string;
}

/** Available government service information */
export interface Service {
  /** Unique service identifier */
  id: string;
  /** Service name */
  name: string;
  /** Detailed service description */
  description: string;
  /** Expected duration in minutes */
  duration: number; // in minutes
  /** Service cost (optional) */
  price?: string;
}

/** Available appointment time slot */
export interface TimeSlot {
  /** Unique time slot identifier */
  id: string;
  /** Time display string (e.g., "10:00 AM") */
  time: string;
  /** Whether this slot is available for booking */
  isAvailable: boolean;
}

/** All parishes in Jamaica */
export const parishes: Parish[] = [
  { id: '1', name: 'Kingston' },
  { id: '2', name: 'St. Andrew' },
  { id: '3', name: 'St. Catherine' },
  { id: '4', name: 'Clarendon' },
  { id: '5', name: 'Manchester' },
  { id: '6', name: 'St. Elizabeth' },
  { id: '7', name: 'Westmoreland' },
  { id: '8', name: 'Hanover' },
  { id: '9', name: 'St. James' },
  { id: '10', name: 'Trelawny' },
  { id: '11', name: 'St. Ann' },
  { id: '12', name: 'St. Mary' },
  { id: '13', name: 'Portland' },
  { id: '14', name: 'St. Thomas' }
];

/** All government office branches organized by parish */
export const branches: Branch[] = [
  // Kingston branches
  { id: '1', name: 'Kingston Downtown Office', parishId: '1', address: '12 King Street, Kingston', phone: '876-922-1234' },
  { id: '2', name: 'Kingston Uptown Branch', parishId: '1', address: '45 Hope Road, Kingston 6', phone: '876-927-5678' },
  { id: '3', name: 'New Kingston Office', parishId: '1', address: '78 Knutsford Boulevard, Kingston 5', phone: '876-929-9012' },
  
  // St. Andrew branches
  { id: '4', name: 'Half Way Tree Office', parishId: '2', address: '23 Constant Spring Road, Kingston 10', phone: '876-926-3456' },
  { id: '5', name: 'Liguanea Branch', parishId: '2', address: '67 Old Hope Road, Kingston 6', phone: '876-977-7890' },
  { id: '6', name: 'Cross Roads Office', parishId: '2', address: '15 Slipe Road, Kingston 5', phone: '876-928-1234' },
  
  // St. Catherine branches
  { id: '7', name: 'Spanish Town Office', parishId: '3', address: '34 King Street, Spanish Town', phone: '876-984-5678' },
  { id: '8', name: 'Portmore Branch', parishId: '3', address: '89 Portmore Pines Plaza, Portmore', phone: '876-988-9012' },
  
  // Clarendon branches
  { id: '9', name: 'May Pen Office', parishId: '4', address: '56 Main Street, May Pen', phone: '876-986-3456' },
  { id: '10', name: 'Chapelton Branch', parishId: '4', address: '12 Church Street, Chapelton', phone: '876-986-7890' },
  
  // Manchester branches
  { id: '11', name: 'Mandeville Office', parishId: '5', address: '78 Manchester Road, Mandeville', phone: '876-962-1234' },
  { id: '12', name: 'Christiana Branch', parishId: '5', address: '23 Main Street, Christiana', phone: '876-964-5678' },
  
  // St. Elizabeth branches
  { id: '13', name: 'Black River Office', parishId: '6', address: '45 High Street, Black River', phone: '876-965-9012' },
  { id: '14', name: 'Santa Cruz Branch', parishId: '6', address: '67 Main Road, Santa Cruz', phone: '876-966-3456' },
  
  // Westmoreland branches
  { id: '15', name: 'Savanna-la-Mar Office', parishId: '7', address: '12 Great George Street, Savanna-la-Mar', phone: '876-955-7890' },
  { id: '16', name: 'Negril Branch', parishId: '7', address: '34 Norman Manley Boulevard, Negril', phone: '876-957-1234' },
  
  // Hanover branches
  { id: '17', name: 'Lucea Office', parishId: '8', address: '56 Watson Taylor Street, Lucea', phone: '876-956-5678' },
  
  // St. James branches
  { id: '18', name: 'Montego Bay Office', parishId: '9', address: '78 St. James Street, Montego Bay', phone: '876-952-9012' },
  { id: '19', name: 'Fairview Branch', parishId: '9', address: '23 Fairview Avenue, Montego Bay', phone: '876-953-3456' },
  
  // Trelawny branches
  { id: '20', name: 'Falmouth Office', parishId: '10', address: '45 Water Square, Falmouth', phone: '876-954-7890' },
  
  // St. Ann branches
  { id: '21', name: 'St. Ann\'s Bay Office', parishId: '11', address: '67 Main Street, St. Ann\'s Bay', phone: '876-972-1234' },
  { id: '22', name: 'Ocho Rios Branch', parishId: '11', address: '89 Main Street, Ocho Rios', phone: '876-974-5678' },
  
  // St. Mary branches
  { id: '23', name: 'Port Maria Office', parishId: '12', address: '12 Harbour Street, Port Maria', phone: '876-994-9012' },
  
  // Portland branches
  { id: '24', name: 'Port Antonio Office', parishId: '13', address: '34 West Street, Port Antonio', phone: '876-993-3456' },
  
  // St. Thomas branches
  { id: '25', name: 'Morant Bay Office', parishId: '14', address: '56 Queen Street, Morant Bay', phone: '876-982-7890' }
];

/** Available government services */
export const services: Service[] = [
  { id: '1', name: 'Tax Consultation', description: 'Personal and business tax advice', duration: 45 },
  { id: '2', name: 'Tax Return Filing', description: 'Assistance with tax return preparation and filing', duration: 60 },
  { id: '3', name: 'Driver\'s License Renewal', description: 'Renew your driver\'s license', duration: 30 },
  { id: '4', name: 'Vehicle Registration', description: 'Register a new or used vehicle', duration: 45 },
  { id: '5', name: 'Birth Certificate Application', description: 'Apply for a new birth certificate', duration: 30 },
  { id: '6', name: 'Passport Application', description: 'Apply for a new passport', duration: 60 },
  { id: '7', name: 'Business License Application', description: 'Apply for a business operating license', duration: 90 },
  { id: '8', name: 'Social Services Consultation', description: 'Benefits and assistance program consultation', duration: 45 },
  { id: '9', name: 'Property Tax Assessment', description: 'Property tax evaluation and assessment', duration: 60 },
  { id: '10', name: 'Marriage License Application', description: 'Apply for a marriage license', duration: 30 },
  { id: '11', name: 'Work Permit Application', description: 'Apply for a work permit', duration: 75 },
  { id: '12', name: 'General Document Processing', description: 'Processing of various government documents', duration: 30 }
];

/**
 * Generates available time slots for a given date
 * @param date - Date string in YYYY-MM-DD format
 * @returns Array of time slots with availability status
 * 
 * @example
 * const slots = generateTimeSlots('2024-01-15');
 * // Returns array of TimeSlot objects with random availability
 */
export const generateTimeSlots = (date: string): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const times = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM'
  ];
  
  times.forEach((time, index) => {
    // Randomly make some slots unavailable for demo purposes (70% availability)
    const isAvailable = Math.random() > 0.3;
    slots.push({
      id: `${date}-${index}`,
      time,
      isAvailable
    });
  });
  
  return slots;
};