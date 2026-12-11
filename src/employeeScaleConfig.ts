/**
 * Employee Cut-Out Image Scale Factor & Vertical Offset Configuration
 *
 * Adjust the scale factor to zoom/scale each employee's image.
 * - Anchored at the bottom baseline (scales upwards, left, and right).
 * - Default scale = 1.2 (matching Jaidan Krishna) with 20px downward shift
 *   for all employees except the explicit exclusion list below.
 *
 * You can match by Employee Name, Employee ID (e.g. 'CG-CON-002'), or WordPress Post ID.
 */

export const DEFAULT_EMPLOYEE_IMAGE_SCALE = 1.35;
export const DEFAULT_EMPLOYEE_IMAGE_OFFSET_Y = 120;

const EXCLUDED_NAMES = new Set(
  [
    'nurul islam',
    'john mark verar',
    'coleen delos santos',
    'kim coleen h. delossantos',
    'jess parajas',
    'jesmilym parajas',
    'sailosi davetanivalu',
    'Princess Ara Jean Tapil',
    'Charlene Papa',
    'Charlene C. Papa',
    'Kim Reyes',
    'Kimberly T. Reyes',
    'Michale Jacomilla',
    'Michaleb B. Jacomilla',
    'Susan Cruiz',
    'Cyril Parilla',
    'Cyril Ann Parilla',
    'Genevieve Pamintuan',
    'Genevieve A. Pamintuan',
    'Joey Mitchel R. Alia',
    'Tracy Noval',
    'Tracy Joy Noval',
    'Kartika',
    'Ellyshah La Torre',
    'Tessa Abigail G. Parawan',
    'Annette Silva',
    'Maria Pedrosa',
    'Alvin Rao',
    'Gopal Kochak',
    'Dr. Nisha Kalra Chadda',
    'Dr. Shweta Solanki',
    'Aswini Devi',
    'Ashwini Devi',
  ].map((name) => name.trim().toLowerCase())
);

const EXCLUDED_EMPLOYEE_IDS = new Set([
  'CG-MKT-003', // Nurul Islam
  'CG-ADM-002', // John Mark Verar
  'CG-ADM-003', // Coleen Delos Santos
  'CG-ADM-004', // Jess Parajas
  'CG-ADM-005', // Sailosi Davetanivalu
  'CG-ADM-008', // Princess Ara Jean Tapil
  'CG-ADM-009', // Charlene Papa
  'CG-ADM-010', // Kim Reyes
  'CG-ADM-011', // Michale Jacomilla
  'CG-ADM-012', // Susan Cruiz
  'CG-ADM-013', // Cyril Parilla
  'CG-ADM-014', // Genevieve Pamintuan
  'CG-ADM-015', // Joey Mitchel R. Alia
  'CG-ADM-017', // Tracy Noval
  'CG-ADM-019', // Kartika
  'CG-ADM-020', // Ellyshah La Torre
  'CG-ADM-021', // Tessa Abigail G. Parawan
  'CG-ADM-023', // Annette Silva
  'CG-ADM-024', // Maria Pedrosa
  'CG-CON-016', // Gopal Kochak
  'CG-CON-017', // Dr. Nisha Kalra Chadda
  'CG-CON-018', // Dr. Shweta Solanki
  'CG-CON-032', // Aswini Devi
  'CG-CON-036', // Alvin Rao
]);

export const EMPLOYEE_IMAGE_SCALE: Record<string, number> = {
  // ==========================================
  // MARKETING TEAM
  // ==========================================
  "Deepanshu Gupta": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-MKT-002
  "K Zothanpuia": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-MKT-001
  "Nurul Islam": 1.2,                                   // CG-MKT-003 (excluded from offset & global override)
  "Antu Tanchangya": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-MKT-004

  // ==========================================
  // CONSULTANT TEAM
  // ==========================================
  "Ratul Dasgupta": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-CON-002 (has cut-out photo)
  "Abhik Purkayastha": DEFAULT_EMPLOYEE_IMAGE_SCALE,    // CG-CON-019 (has cut-out photo)
  "Ankit Chattopadhyay": DEFAULT_EMPLOYEE_IMAGE_SCALE,  // CG-CON-028 (has cut-out photo)
  "Arpan Sinha": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-CON-003
  "Rajdeep Singh": DEFAULT_EMPLOYEE_IMAGE_SCALE,        // CG-CON-004
  "Paulami Saha": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-006
  "Arya Sah": DEFAULT_EMPLOYEE_IMAGE_SCALE,             // CG-CON-007
  "Sweta Kumari": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-008
  "Debankur Dey": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-009
  "Shreyasi Ghatak": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-CON-010
  "Yashi Sharma": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-011
  "Soudip Das": DEFAULT_EMPLOYEE_IMAGE_SCALE,           // CG-CON-012
  "Bishu Roy": DEFAULT_EMPLOYEE_IMAGE_SCALE,            // CG-CON-013
  "Shounak Banerjee": DEFAULT_EMPLOYEE_IMAGE_SCALE,     // CG-CON-015
  "Gopal Kochak": 1.0,                                  // CG-CON-016 (excluded)
  "Dr. Nisha Kalra Chadda": 1.0,                        // CG-CON-017 (excluded)
  "Dr. Shweta Solanki": 1.0,                            // CG-CON-018 (excluded)
  "Srijita Chakraborty": DEFAULT_EMPLOYEE_IMAGE_SCALE,  // CG-CON-020
  "Rishikesh Das": DEFAULT_EMPLOYEE_IMAGE_SCALE,        // CG-CON-021
  "Sagnik Saha": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-CON-022
  "Priya Pal Singh": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-CON-023
  "Iffat Ali": DEFAULT_EMPLOYEE_IMAGE_SCALE,            // CG-CON-024
  "Debangshu Roy": DEFAULT_EMPLOYEE_IMAGE_SCALE,        // CG-CON-025
  "Dibyashri Chakraborty": DEFAULT_EMPLOYEE_IMAGE_SCALE,// CG-CON-026
  "Upasana Saha": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-027
  "Soumi Kar": DEFAULT_EMPLOYEE_IMAGE_SCALE,            // CG-CON-029
  "Soujanna Chowdhury": DEFAULT_EMPLOYEE_IMAGE_SCALE,   // CG-CON-030
  "Sagnik Chatterjee": DEFAULT_EMPLOYEE_IMAGE_SCALE,    // CG-CON-031
  "Aswini Devi": 1.0,                                   // CG-CON-032 (excluded)
  "Priya Kumari": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-033
  "Sevuloni Ratu": DEFAULT_EMPLOYEE_IMAGE_SCALE,        // CG-CON-034
  "Avigyan Ray": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-CON-035
  "Alvin Rao": 1.0,                                     // CG-CON-036 (excluded)
  "Sumedha Sadhu": DEFAULT_EMPLOYEE_IMAGE_SCALE,        // CG-CON-037
  "Deb Acharyya": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-038
  "Krishnendu Roy": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-CON-039
  "Sudip Meddya": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-CON-040

  // ==========================================
  // OPERATIONAL SUPPORT TEAM
  // ==========================================
  "Nilanjan Kumar": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-OPS-001
  "Dev Panda": DEFAULT_EMPLOYEE_IMAGE_SCALE,            // CG-OPS-002
  "Tanmoy Dey": DEFAULT_EMPLOYEE_IMAGE_SCALE,           // CG-OPS-003
  "Wasim Rajjak": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-OPS-004
  "Sharmishtha Chakraborty": DEFAULT_EMPLOYEE_IMAGE_SCALE, // CG-OPS-005
  "Knight Yontawin": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-OPS-006
  "Kenji Panwa": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-OPS-007
  "Andrew Moitra": DEFAULT_EMPLOYEE_IMAGE_SCALE,        // CG-OPS-008
  "Ming Atthamaethakul": DEFAULT_EMPLOYEE_IMAGE_SCALE,  // CG-OPS-009
  "Somrik Nath": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-OPS-010
  "Suyash Murty": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-OPS-011
  "Pritam Goswami": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-OPS-012
  "Partho Mukherjee": DEFAULT_EMPLOYEE_IMAGE_SCALE,     // CG-OPS-013
  "Anurupa Saha": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-OPS-014
  "Uma Dutta": DEFAULT_EMPLOYEE_IMAGE_SCALE,            // CG-OPS-015
  "Adri Basu": DEFAULT_EMPLOYEE_IMAGE_SCALE,            // CG-OPS-016
  "Kaokla Gerttawee": DEFAULT_EMPLOYEE_IMAGE_SCALE,     // CG-OPS-017
  "Jay Prakash Singh": DEFAULT_EMPLOYEE_IMAGE_SCALE,    // CG-OPS-018
  "Ayan Mitra": DEFAULT_EMPLOYEE_IMAGE_SCALE,           // CG-OPS-019
  "Farhan Javed": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-OPS-020
  "Soham Chakraborty": DEFAULT_EMPLOYEE_IMAGE_SCALE,    // CG-OPS-021
  "Abraz Arshad": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-OPS-022
  "Siddhartha Sikder": DEFAULT_EMPLOYEE_IMAGE_SCALE,    // CG-OPS-023
  "Shemonti Mitra": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-OPS-024
  "Puja Dutta": DEFAULT_EMPLOYEE_IMAGE_SCALE,           // CG-OPS-025
  "Anjali Yadav": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-OPS-026
  "Ayan Bhattacharya": DEFAULT_EMPLOYEE_IMAGE_SCALE,    // CG-OPS-027
  "Debdoot Karmakar": DEFAULT_EMPLOYEE_IMAGE_SCALE,     // CG-OPS-028
  "Sobana Pakhira": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-OPS-029
  "Parvinder Singh": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-OPS-030
  "Ahraz Arshad": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // 22268

  // ==========================================
  // LEARNING & ACADEMIC OPERATIONS TEAM
  // ==========================================
  "Jaidan Krishna": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-ADM-001
  "John Mark Verar": 1.0,                               // CG-ADM-002 (excluded)
  "Coleen Delos Santos": 1.0,                           // CG-ADM-003 (excluded)
  "Jess Parajas": 1.0,                                  // CG-ADM-004 (excluded)
  "Sailosi Davetanivalu": 1.0,                          // CG-ADM-005 (excluded)
  "Animesh Dutta": DEFAULT_EMPLOYEE_IMAGE_SCALE,        // CG-ADM-006
  "Suchandra Dhar": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-ADM-007
  "Princess Ara Jean Tapil": 1.0,                       // CG-ADM-008 (excluded)
  "Charlene Papa": 1.0,                                 // CG-ADM-009 (excluded)
  "Kim Reyes": 1.0,                                     // CG-ADM-010 (excluded)
  "Michale Jacomilla": 1.0,                             // CG-ADM-011 (excluded)
  "Susan Cruiz": 1.0,                                   // CG-ADM-012 (excluded)
  "Cyril Parilla": 1.0,                                 // CG-ADM-013 (excluded)
  "Genevieve Pamintuan": 1.0,                           // CG-ADM-014 (excluded)
  "Joey Mitchel R. Alia": 1.0,                          // CG-ADM-015 (excluded)
  "Aditi Nagar": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-ADM-016
  "Tracy Noval": 1.0,                                   // CG-ADM-017 (excluded)
  "Kartika": 1.0,                                       // CG-ADM-019 (excluded)
  "Ellyshah La Torre": 1.0,                             // CG-ADM-020 (excluded)
  "Tessa Abigail G. Parawan": 1.0,                      // CG-ADM-021 (excluded)
  "Annette Silva": 1.0,                                 // CG-ADM-023 (excluded)
  "Maria Pedrosa": 1.0,                                 // CG-ADM-024 (excluded)
  "Soumili Chakraborty": DEFAULT_EMPLOYEE_IMAGE_SCALE,  // CG-ADM-025

  // ==========================================
  // HUMAN STRATEGY TEAM
  // ==========================================
  "Cole Thumpongkol": DEFAULT_EMPLOYEE_IMAGE_SCALE,     // CG-HS-001
  "Hugo Aungsuphat": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-HS-002
  "Tania Parvin": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-HS-003
  "Sweta Singh": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-HS-004
  "Arm Goenchanart": DEFAULT_EMPLOYEE_IMAGE_SCALE,      // CG-HS-005
  "Bireswar Chatterjee": DEFAULT_EMPLOYEE_IMAGE_SCALE,  // CG-HS-006
  "Sohom Sinha": DEFAULT_EMPLOYEE_IMAGE_SCALE,          // CG-HS-007

  // ==========================================
  // EXECUTIVE ASSISTANT TEAM
  // ==========================================
  "Jitesh Agarwal": DEFAULT_EMPLOYEE_IMAGE_SCALE,       // CG-EA-002
  "Faruk Biswas": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-EA-003
  "Sayan Sai": DEFAULT_EMPLOYEE_IMAGE_SCALE,            // CG-EA-004
  "Rittik Yadav": DEFAULT_EMPLOYEE_IMAGE_SCALE,         // CG-EA-005
};

function isExcludedEmployee(emp?: {
  id?: string | number;
  employee_id?: string;
  name?: string;
}): boolean {
  if (!emp) return false;
  const normalizedName = emp.name?.trim().toLowerCase();
  if (normalizedName && EXCLUDED_NAMES.has(normalizedName)) {
    return true;
  }
  const normalizedEmpId = emp.employee_id?.trim().toUpperCase();
  if (normalizedEmpId && EXCLUDED_EMPLOYEE_IDS.has(normalizedEmpId)) {
    return true;
  }
  return false;
}

/**
 * Returns the scale factor for a given employee (defaults to 1.2, matching Jaidan Krishna).
 */
export function getEmployeeImageScale(emp?: {
  id?: string | number;
  employee_id?: string;
  name?: string;
}): number {
  if (!emp) return DEFAULT_EMPLOYEE_IMAGE_SCALE;

  // 1. Match by name
  if (emp.name && EMPLOYEE_IMAGE_SCALE[emp.name] !== undefined) {
    return EMPLOYEE_IMAGE_SCALE[emp.name];
  }

  // 2. Match by trimmed case-insensitive name for excluded entries
  const normalizedName = emp.name?.trim().toLowerCase();
  if (normalizedName) {
    for (const [key, val] of Object.entries(EMPLOYEE_IMAGE_SCALE)) {
      if (key.toLowerCase() === normalizedName) {
        return val;
      }
    }
  }

  // 3. Match by employee_id (e.g. CG-CON-002)
  if (emp.employee_id && EMPLOYEE_IMAGE_SCALE[emp.employee_id] !== undefined) {
    return EMPLOYEE_IMAGE_SCALE[emp.employee_id];
  }

  // 4. Match by ID / Post ID
  if (emp.id && EMPLOYEE_IMAGE_SCALE[String(emp.id)] !== undefined) {
    return EMPLOYEE_IMAGE_SCALE[String(emp.id)];
  }

  if (isExcludedEmployee(emp)) {
    return 1.0;
  }

  return DEFAULT_EMPLOYEE_IMAGE_SCALE;
}

/**
 * Returns the downward Y offset (in px) for a given employee cut-out image.
 * Returns 0 for excluded employees, and 20 for all others.
 */
export function getEmployeeImageOffsetY(emp?: {
  id?: string | number;
  employee_id?: string;
  name?: string;
}): number {
  if (!emp || isExcludedEmployee(emp)) {
    return 0;
  }
  return DEFAULT_EMPLOYEE_IMAGE_OFFSET_Y;
}
