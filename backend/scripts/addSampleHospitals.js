import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Hospital from "../models/hospitalModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const hospitals = [
  // New York
  {
    name: "New York General Hospital",
    address: "123 Main St, New York, NY",
    phone: "+1-212-555-1234",
    email: "info@nygh.com",
    location: { type: "Point", coordinates: [-74.0060, 40.7128] },
    city: "New York",
    specialties: ["Cardiology", "Neurology", "Oncology"],
    rating: 4.5
  },
  {
    name: "Mount Sinai Hospital",
    address: "1 Gustave L. Levy Pl, New York, NY",
    phone: "+1-212-555-1235",
    email: "info@mountsinai.org",
    location: { type: "Point", coordinates: [-73.9830, 40.7527] },
    city: "New York",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.3
  },
  {
    name: "NYU Langone Medical Center",
    address: "550 1st Ave, New York, NY",
    phone: "+1-212-555-1236",
    email: "info@nyulangone.org",
    location: { type: "Point", coordinates: [-73.9749, 40.7282] },
    city: "New York",
    specialties: ["Cardiology", "Neurology", "Orthopedics"],
    rating: 4.4
  },

  // Los Angeles
  {
    name: "Los Angeles Heart Center",
    address: "456 Health Ave, Los Angeles, CA",
    phone: "+1-213-555-5678",
    email: "contact@lahc.com",
    location: { type: "Point", coordinates: [-118.2437, 34.0522] },
    city: "Los Angeles",
    specialties: ["Cardiology", "Surgery"],
    rating: 4.2
  },
  {
    name: "Cedars-Sinai Medical Center",
    address: "8700 Beverly Blvd, Los Angeles, CA",
    phone: "+1-213-555-5679",
    email: "info@cedars-sinai.org",
    location: { type: "Point", coordinates: [-118.3820, 34.0760] },
    city: "Los Angeles",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.6
  },

  // Chicago
  {
    name: "Chicago Medical Center",
    address: "789 Care Blvd, Chicago, IL",
    phone: "+1-312-555-9012",
    email: "admin@cmc.com",
    location: { type: "Point", coordinates: [-87.6298, 41.8781] },
    city: "Chicago",
    specialties: ["Cardiology", "Pediatrics"],
    rating: 4.0
  },
  {
    name: "Rush University Medical Center",
    address: "1653 W Congress Pkwy, Chicago, IL",
    phone: "+1-312-555-9013",
    email: "info@rush.edu",
    location: { type: "Point", coordinates: [-87.6250, 41.8736] },
    city: "Chicago",
    specialties: ["Cardiology", "Emergency", "Surgery"],
    rating: 4.2
  },

  // Houston
  {
    name: "Houston Cardiac Institute",
    address: "321 Heart St, Houston, TX",
    phone: "+1-713-555-3456",
    email: "support@hci.com",
    location: { type: "Point", coordinates: [-95.3698, 29.7604] },
    city: "Houston",
    specialties: ["Cardiology"],
    rating: 4.3
  },
  {
    name: "Texas Heart Institute",
    address: "6770 Bertner Ave, Houston, TX",
    phone: "+1-713-555-3457",
    email: "info@texasheart.org",
    location: { type: "Point", coordinates: [-95.3965, 29.7073] },
    city: "Houston",
    specialties: ["Cardiology", "Surgery"],
    rating: 4.5
  },

  // Phoenix
  {
    name: "Phoenix Heart Hospital",
    address: "654 Wellness Dr, Phoenix, AZ",
    phone: "+1-602-555-7890",
    email: "info@phh.com",
    location: { type: "Point", coordinates: [-112.0740, 33.4484] },
    city: "Phoenix",
    specialties: ["Cardiology", "Emergency"],
    rating: 3.8
  },

  // Boston
  {
    name: "Massachusetts General Hospital",
    address: "55 Fruit St, Boston, MA",
    phone: "+1-617-555-1111",
    email: "info@mgh.harvard.edu",
    location: { type: "Point", coordinates: [-71.0589, 42.3601] },
    city: "Boston",
    specialties: ["Cardiology", "Neurology", "Oncology"],
    rating: 4.7
  },
  {
    name: "Brigham and Women's Hospital",
    address: "75 Francis St, Boston, MA",
    phone: "+1-617-555-1112",
    email: "info@brighamandwomens.org",
    location: { type: "Point", coordinates: [-71.0655, 42.3631] },
    city: "Boston",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.5
  },

  // Seattle
  {
    name: "Swedish Medical Center",
    address: "747 Broadway, Seattle, WA",
    phone: "+1-206-555-2222",
    email: "info@swedish.org",
    location: { type: "Point", coordinates: [-122.3321, 47.6062] },
    city: "Seattle",
    specialties: ["Cardiology", "Orthopedics", "Neurology"],
    rating: 4.1
  },

  // Denver
  {
    name: "UCHealth University of Colorado Hospital",
    address: "12605 E 16th Ave, Aurora, CO",
    phone: "+1-303-555-3333",
    email: "info@uchealth.org",
    location: { type: "Point", coordinates: [-104.9903, 39.7392] },
    city: "Denver",
    specialties: ["Cardiology", "Oncology", "Pediatrics"],
    rating: 4.3
  },

  // Miami
  {
    name: "Jackson Memorial Hospital",
    address: "1611 NW 12th Ave, Miami, FL",
    phone: "+1-305-555-4444",
    email: "info@jacksonhealth.org",
    location: { type: "Point", coordinates: [-80.1918, 25.7617] },
    city: "Miami",
    specialties: ["Cardiology", "Emergency", "Surgery"],
    rating: 4.0
  },

  // Atlanta
  {
    name: "Emory University Hospital",
    address: "1364 Clifton Rd NE, Atlanta, GA",
    phone: "+1-404-555-5555",
    email: "info@emoryhealthcare.org",
    location: { type: "Point", coordinates: [-84.3900, 33.7490] },
    city: "Atlanta",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.4
  },

  // Dallas
  {
    name: "UT Southwestern Medical Center",
    address: "6201 Harry Hines Blvd, Dallas, TX",
    phone: "+1-214-555-6666",
    email: "info@utsouthwestern.edu",
    location: { type: "Point", coordinates: [-96.7970, 32.7767] },
    city: "Dallas",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.2
  },

  // San Francisco
  {
    name: "UCSF Medical Center",
    address: "505 Parnassus Ave, San Francisco, CA",
    phone: "+1-415-555-7777",
    email: "info@ucsf.edu",
    location: { type: "Point", coordinates: [-122.4194, 37.7749] },
    city: "San Francisco",
    specialties: ["Cardiology", "Neurology", "Oncology"],
    rating: 4.6
  },

  // Las Vegas
  {
    name: "Valley Hospital Medical Center",
    address: "620 Shadow Ln, Las Vegas, NV",
    phone: "+1-702-555-8888",
    email: "info@valleyhospital.org",
    location: { type: "Point", coordinates: [-115.1398, 36.1699] },
    city: "Las Vegas",
    specialties: ["Cardiology", "Emergency", "Surgery"],
    rating: 3.9
  },

  // Delhi
  {
    name: "AIIMS Delhi",
    address: "Ansari Nagar, New Delhi, India",
    phone: "+91-11-555-1234",
    email: "contact@aiimsdelhi.com",
    location: { type: "Point", coordinates: [77.1025, 28.7041] },
    city: "Delhi",
    specialties: ["Cardiology", "Neurology", "Oncology", "Surgery"],
    rating: 4.7
  },
  {
    name: "Max Super Speciality Hospital",
    address: "1,2 Press Enclave Road, Saket, New Delhi, India",
    phone: "+91-11-555-7890",
    email: "support@maxdelhi.com",
    location: { type: "Point", coordinates: [77.1025, 28.7041] },
    city: "Delhi",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.6
  },
  {
    name: "Apollo Hospital Delhi",
    address: "Mathura Rd, Sarita Vihar, New Delhi, India",
    phone: "+91-11-555-7891",
    email: "info@apollodelhi.com",
    location: { type: "Point", coordinates: [77.1025, 28.7041] },
    city: "Delhi",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.4
  },

  // Mumbai
  {
    name: "Apollo Hospitals Mumbai",
    address: "Plot 13, Parsik Hill Rd, Mumbai, India",
    phone: "+91-22-555-5678",
    email: "info@apollomumbai.com",
    location: { type: "Point", coordinates: [72.8777, 19.0760] },
    city: "Mumbai",
    specialties: ["Cardiology", "Orthopedics", "Gastroenterology"],
    rating: 4.4
  },
  {
    name: "Kokilaben Dhirubhai Ambani Hospital Mumbai",
    address: "Rao Saheb Acharya Rd, Mumbai, India",
    phone: "+91-22-555-4444",
    email: "contact@kokilabenhospital.com",
    location: { type: "Point", coordinates: [72.8311, 19.1363] },
    city: "Mumbai",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.7
  },
  {
    name: "Tata Memorial Hospital Mumbai",
    address: "Dr E Borges Rd, Mumbai, India",
    phone: "+91-22-555-7777",
    email: "info@tatamemorial.com",
    location: { type: "Point", coordinates: [72.8376, 19.0014] },
    city: "Mumbai",
    specialties: ["Oncology", "Cardiology", "Neurology"],
    rating: 4.6
  },

  // Bangalore
  {
    name: "Manipal Hospital Bangalore",
    address: "98, HAL Old Airport Rd, Bangalore, India",
    phone: "+91-80-555-9012",
    email: "contact@manipalbangalore.com",
    location: { type: "Point", coordinates: [77.5946, 12.9716] },
    city: "Bangalore",
    specialties: ["Cardiology", "Nephrology", "Urology"],
    rating: 4.1
  },
  {
    name: "Fortis Hospital Bangalore",
    address: "154/9, Bannerghatta Road, Bangalore, India",
    phone: "+91-80-555-3333",
    email: "info@fortisbangalore.com",
    location: { type: "Point", coordinates: [77.6000, 12.9716] },
    city: "Bangalore",
    specialties: ["Cardiology", "Neurology", "Oncology"],
    rating: 4.5
  },
  {
    name: "Apollo Hospital Bangalore",
    address: "154/11, Bannerghatta Road, Bangalore, India",
    phone: "+91-80-555-3334",
    email: "info@apollobangalore.com",
    location: { type: "Point", coordinates: [77.5946, 12.9716] },
    city: "Bangalore",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.3
  },

  // Chennai
  {
    name: "Apollo Hospitals Chennai",
    address: "21 Greams Lane, Chennai, India",
    phone: "+91-44-555-1111",
    email: "info@apollocennai.com",
    location: { type: "Point", coordinates: [80.2707, 13.0827] },
    city: "Chennai",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.5
  },
  {
    name: "Fortis Malar Hospital",
    address: "52 1st Main Rd, Chennai, India",
    phone: "+91-44-555-1112",
    email: "info@fortismalar.com",
    location: { type: "Point", coordinates: [80.2707, 13.0827] },
    city: "Chennai",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.2
  },

  // Kolkata
  {
    name: "Apollo Gleneagles Hospital",
    address: "58 Canal Circular Rd, Kolkata, India",
    phone: "+91-33-555-2222",
    email: "info@apollokolkata.com",
    location: { type: "Point", coordinates: [88.3639, 22.5726] },
    city: "Kolkata",
    specialties: ["Cardiology", "Oncology", "Surgery"],
    rating: 4.3
  },

  // Hyderabad
  {
    name: "Apollo Hospital Hyderabad",
    address: "Road No 72, Jubilee Hills, Hyderabad, India",
    phone: "+91-40-555-3333",
    email: "info@apollohyderabad.com",
    location: { type: "Point", coordinates: [78.4867, 17.3850] },
    city: "Hyderabad",
    specialties: ["Cardiology", "Neurology", "Oncology"],
    rating: 4.4
  },

  // Pune
  {
    name: "Ruby Hall Clinic",
    address: "40 Sassoon Rd, Pune, India",
    phone: "+91-20-555-4444",
    email: "info@rubyhall.com",
    location: { type: "Point", coordinates: [73.8567, 18.5204] },
    city: "Pune",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.1
  },

  // Ahmedabad
  {
    name: "Apollo Hospital Ahmedabad",
    address: "Plot No.1A, Bhat GIDC Estate, Ahmedabad, India",
    phone: "+91-79-555-5555",
    email: "info@apolloahmedabad.com",
    location: { type: "Point", coordinates: [72.5714, 23.0225] },
    city: "Ahmedabad",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.2
  },

  // Jaipur
  {
    name: "Fortis Escorts Hospital Jaipur",
    address: "Jawaharlal Nehru Marg, Jaipur, India",
    phone: "+91-141-555-6666",
    email: "info@fortisjaipur.com",
    location: { type: "Point", coordinates: [75.7873, 26.9124] },
    city: "Jaipur",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.0
  },

  // Lucknow
  {
    name: "Medanta Hospital Lucknow",
    address: "Sector A, Pocket 1, Sushant Golf City, Lucknow, India",
    phone: "+91-522-555-7777",
    email: "info@medantalucknow.com",
    location: { type: "Point", coordinates: [80.9462, 26.8467] },
    city: "Lucknow",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.3
  },

  // Chandigarh
  {
    name: "PGIMER Chandigarh",
    address: "Sector 12, Chandigarh, India",
    phone: "+91-172-555-8888",
    email: "info@pgimer.edu.in",
    location: { type: "Point", coordinates: [76.7794, 30.7333] },
    city: "Chandigarh",
    specialties: ["Cardiology", "Neurology", "Surgery"],
    rating: 4.5
  },

  // Hubballi
  {
    name: "KLES Hospital Hubballi",
    address: "Nehru Nagar, Hubballi, Karnataka, India",
    phone: "+91-836-555-3456",
    email: "admin@kleshubballi.com",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    specialties: ["Cardiology", "General Medicine", "Pediatrics"],
    rating: 3.9
  },
  {
    name: "SDM Hospital Hubballi",
    address: "Sattur, Hubballi, Karnataka, India",
    phone: "+91-836-555-1111",
    email: "info@sdmhubballi.com",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    specialties: ["Cardiology", "General Medicine", "Surgery"],
    rating: 4.0
  },
  {
    name: "Apollo Hospital Hubballi",
    address: "P B Road, Hubballi, Karnataka, India",
    phone: "+91-836-555-2222",
    email: "info@apollohubballi.com",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.4
  },
  {
    name: "Fortis Hospital Hubballi",
    address: "Navanagar, Hubballi, Karnataka, India",
    phone: "+91-836-555-3333",
    email: "info@fortishubballi.com",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.2
  },
  {
    name: "Manipal Hospital Hubballi",
    address: "Malamaddi, Hubballi, Karnataka, India",
    phone: "+91-836-555-4444",
    email: "contact@manipalhubballi.com",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    specialties: ["Cardiology", "Pediatrics", "Orthopedics"],
    rating: 4.1
  },
  {
    name: "Columbia Asia Hospital Hubballi",
    address: "Saptapur, Hubballi, Karnataka, India",
    phone: "+91-836-555-5555",
    email: "info@columbiaasiahubballi.com",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    specialties: ["Cardiology", "Neurology", "Oncology"],
    rating: 4.3
  },

  // Dharwad
  {
    name: "SDM Hospital Dharwad",
    address: "Sattur, Dharwad, Karnataka, India",
    phone: "+91-836-555-1111",
    email: "info@sdmdharwad.com",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    specialties: ["Cardiology", "General Medicine", "Surgery"],
    rating: 4.0
  },
  {
    name: "Apollo Hospital Dharwad",
    address: "P B Road, Dharwad, Karnataka, India",
    phone: "+91-836-555-2222",
    email: "info@apollodharwad.com",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.4
  },
  {
    name: "Fortis Hospital Dharwad",
    address: "Navanagar, Dharwad, Karnataka, India",
    phone: "+91-836-555-3333",
    email: "info@fortisdharwad.com",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.2
  },
  {
    name: "Manipal Hospital Dharwad",
    address: "Malamaddi, Dharwad, Karnataka, India",
    phone: "+91-836-555-4444",
    email: "contact@manipaldharwad.com",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    specialties: ["Cardiology", "Pediatrics", "Orthopedics"],
    rating: 4.1
  },
  {
    name: "Columbia Asia Hospital Dharwad",
    address: "Saptapur, Dharwad, Karnataka, India",
    phone: "+91-836-555-5555",
    email: "info@columbiaasiadharwad.com",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    specialties: ["Cardiology", "Neurology", "Oncology"],
    rating: 4.3
  },

  // Belgaum
  {
    name: "KLE Hospital Belgaum",
    address: "Nehru Nagar, Belgaum, Karnataka, India",
    phone: "+91-831-555-2222",
    email: "contact@klebelgaum.com",
    location: { type: "Point", coordinates: [74.5050, 15.8497] },
    city: "Belgaum",
    specialties: ["Cardiology", "Pediatrics", "Orthopedics"],
    rating: 4.2
  },

  // Gurgaon
  {
    name: "Medanta Hospital Gurgaon",
    address: "CH Baktawar Singh Rd, Gurgaon, India",
    phone: "+91-124-555-5555",
    email: "info@medantahospital.com",
    location: { type: "Point", coordinates: [77.0266, 28.4595] },
    city: "Gurgaon",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.4
  },

  // Vellore
  {
    name: "Christian Medical College Vellore",
    address: "Ida Scudder Rd, Vellore, Tamil Nadu, India",
    phone: "+91-416-555-6666",
    email: "contact@cmcvellore.com",
    location: { type: "Point", coordinates: [79.1319, 12.9165] },
    city: "Vellore",
    specialties: ["Cardiology", "Pediatrics", "Surgery"],
    rating: 4.3
  },

  // London
  {
    name: "Royal Brompton Hospital",
    address: "Sydney St, London SW3 6NP, UK",
    phone: "+44-20-555-9999",
    email: "info@rbht.nhs.uk",
    location: { type: "Point", coordinates: [-0.1749, 51.4988] },
    city: "London",
    specialties: ["Cardiology", "Respiratory Medicine"],
    rating: 4.6
  },

  // Sydney
  {
    name: "Royal Prince Alfred Hospital",
    address: "50 Missenden Rd, Camperdown NSW 2050, Australia",
    phone: "+61-2-555-0000",
    email: "info@slhd.nsw.gov.au",
    location: { type: "Point", coordinates: [151.2093, -33.8688] },
    city: "Sydney",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.4
  },

  // Toronto
  {
    name: "Toronto General Hospital",
    address: "200 Elizabeth St, Toronto, ON M5G 2C4, Canada",
    phone: "+1-416-555-1111",
    email: "info@uhn.ca",
    location: { type: "Point", coordinates: [-79.3832, 43.6532] },
    city: "Toronto",
    specialties: ["Cardiology", "Surgery", "Emergency"],
    rating: 4.5
  },

  // Dubai
  {
    name: "Cleveland Clinic Abu Dhabi",
    address: "Al Maryah Island, Abu Dhabi, UAE",
    phone: "+971-4-555-2222",
    email: "info@clevalandclinicabudhabi.ae",
    location: { type: "Point", coordinates: [54.3773, 24.4539] },
    city: "Dubai",
    specialties: ["Cardiology", "Oncology", "Neurology"],
    rating: 4.7
  }
];

const addHospitals = async () => {
  try {
    console.log("MONGO_URI used:", process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Clear existing hospitals
    await Hospital.deleteMany({});
    console.log("Cleared existing hospitals");

    for (const hospital of hospitals) {
      const newHospital = new Hospital(hospital);
      await newHospital.save();
      console.log(`Added hospital: ${hospital.name}`);
    }

    console.log("All hospitals added successfully");
  } catch (error) {
    console.error("Error adding hospitals:", error);
  } finally {
    mongoose.disconnect();
  }
};

addHospitals();
