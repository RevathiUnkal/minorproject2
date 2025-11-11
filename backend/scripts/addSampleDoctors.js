import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import Doctor from "../models/doctorModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const doctors = [
  // New York
  {
    name: "Dr. John Smith",
    specialty: "Cardiologist",
    contact: "+1-212-555-1234",
    experience: 15,
    hospital: "New York General Hospital",
    location: { type: "Point", coordinates: [-74.0060, 40.7128] },
    city: "New York",
    phone: "+1-212-555-1234",
    email: "john.smith@nygh.com"
  },
  {
    name: "Dr. Lisa Anderson",
    specialty: "Cardiologist",
    contact: "+1-212-555-1235",
    experience: 12,
    hospital: "Mount Sinai Hospital",
    location: { type: "Point", coordinates: [-73.9830, 40.7527] },
    city: "New York",
    phone: "+1-212-555-1235",
    email: "lisa.anderson@mountsinai.com"
  },
  {
    name: "Dr. Robert Chen",
    specialty: "Cardiologist",
    contact: "+1-212-555-1236",
    experience: 18,
    hospital: "NYU Langone Medical Center",
    location: { type: "Point", coordinates: [-73.9749, 40.7282] },
    city: "New York",
    phone: "+1-212-555-1236",
    email: "robert.chen@nyulangone.com"
  },

  // Los Angeles
  {
    name: "Dr. Emily Johnson",
    specialty: "Cardiologist",
    contact: "+1-213-555-5678",
    experience: 12,
    hospital: "Los Angeles Heart Center",
    location: { type: "Point", coordinates: [-118.2437, 34.0522] },
    city: "Los Angeles",
    phone: "+1-213-555-5678",
    email: "emily.johnson@lahc.com"
  },
  {
    name: "Dr. Maria Rodriguez",
    specialty: "Cardiologist",
    contact: "+1-213-555-5679",
    experience: 14,
    hospital: "Cedars-Sinai Medical Center",
    location: { type: "Point", coordinates: [-118.3820, 34.0760] },
    city: "Los Angeles",
    phone: "+1-213-555-5679",
    email: "maria.rodriguez@cedars-sinai.com"
  },

  // Chicago
  {
    name: "Dr. Michael Brown",
    specialty: "Cardiologist",
    contact: "+1-312-555-9012",
    experience: 18,
    hospital: "Chicago Medical Center",
    location: { type: "Point", coordinates: [-87.6298, 41.8781] },
    city: "Chicago",
    phone: "+1-312-555-9012",
    email: "michael.brown@cmc.com"
  },
  {
    name: "Dr. Jennifer White",
    specialty: "Cardiologist",
    contact: "+1-312-555-9013",
    experience: 16,
    hospital: "Rush University Medical Center",
    location: { type: "Point", coordinates: [-87.6250, 41.8736] },
    city: "Chicago",
    phone: "+1-312-555-9013",
    email: "jennifer.white@rush.edu"
  },

  // Houston
  {
    name: "Dr. Sarah Davis",
    specialty: "Cardiologist",
    contact: "+1-713-555-3456",
    experience: 10,
    hospital: "Houston Cardiac Institute",
    location: { type: "Point", coordinates: [-95.3698, 29.7604] },
    city: "Houston",
    phone: "+1-713-555-3456",
    email: "sarah.davis@hci.com"
  },
  {
    name: "Dr. James Wilson",
    specialty: "Cardiologist",
    contact: "+1-713-555-3457",
    experience: 13,
    hospital: "Texas Heart Institute",
    location: { type: "Point", coordinates: [-95.3965, 29.7073] },
    city: "Houston",
    phone: "+1-713-555-3457",
    email: "james.wilson@texasheart.org"
  },

  // Phoenix
  {
    name: "Dr. David Wilson",
    specialty: "Cardiologist",
    contact: "+1-602-555-7890",
    experience: 14,
    hospital: "Phoenix Heart Hospital",
    location: { type: "Point", coordinates: [-112.0740, 33.4484] },
    city: "Phoenix",
    phone: "+1-602-555-7890",
    email: "david.wilson@phh.com"
  },

  // Boston
  {
    name: "Dr. William Taylor",
    specialty: "Cardiologist",
    contact: "+1-617-555-1111",
    experience: 20,
    hospital: "Massachusetts General Hospital",
    location: { type: "Point", coordinates: [-71.0589, 42.3601] },
    city: "Boston",
    phone: "+1-617-555-1111",
    email: "william.taylor@mgh.harvard.edu"
  },
  {
    name: "Dr. Amanda Parker",
    specialty: "Cardiologist",
    contact: "+1-617-555-1112",
    experience: 11,
    hospital: "Brigham and Women's Hospital",
    location: { type: "Point", coordinates: [-71.0655, 42.3631] },
    city: "Boston",
    phone: "+1-617-555-1112",
    email: "amanda.parker@brighamandwomens.org"
  },

  // Seattle
  {
    name: "Dr. Kevin Lee",
    specialty: "Cardiologist",
    contact: "+1-206-555-2222",
    experience: 15,
    hospital: "Swedish Medical Center",
    location: { type: "Point", coordinates: [-122.3321, 47.6062] },
    city: "Seattle",
    phone: "+1-206-555-2222",
    email: "kevin.lee@swedish.org"
  },

  // Denver
  {
    name: "Dr. Rachel Green",
    specialty: "Cardiologist",
    contact: "+1-303-555-3333",
    experience: 12,
    hospital: "UCHealth University of Colorado Hospital",
    location: { type: "Point", coordinates: [-104.9903, 39.7392] },
    city: "Denver",
    phone: "+1-303-555-3333",
    email: "rachel.green@uchealth.org"
  },

  // Miami
  {
    name: "Dr. Carlos Martinez",
    specialty: "Cardiologist",
    contact: "+1-305-555-4444",
    experience: 17,
    hospital: "Jackson Memorial Hospital",
    location: { type: "Point", coordinates: [-80.1918, 25.7617] },
    city: "Miami",
    phone: "+1-305-555-4444",
    email: "carlos.martinez@jacksonhealth.org"
  },

  // Atlanta
  {
    name: "Dr. Michelle Johnson",
    specialty: "Cardiologist",
    contact: "+1-404-555-5555",
    experience: 14,
    hospital: "Emory University Hospital",
    location: { type: "Point", coordinates: [-84.3900, 33.7490] },
    city: "Atlanta",
    phone: "+1-404-555-5555",
    email: "michelle.johnson@emory.edu"
  },

  // Dallas
  {
    name: "Dr. Thomas Anderson",
    specialty: "Cardiologist",
    contact: "+1-214-555-6666",
    experience: 16,
    hospital: "UT Southwestern Medical Center",
    location: { type: "Point", coordinates: [-96.7970, 32.7767] },
    city: "Dallas",
    phone: "+1-214-555-6666",
    email: "thomas.anderson@utsouthwestern.edu"
  },

  // San Francisco
  {
    name: "Dr. Sophia Chen",
    specialty: "Cardiologist",
    contact: "+1-415-555-7777",
    experience: 13,
    hospital: "UCSF Medical Center",
    location: { type: "Point", coordinates: [-122.4194, 37.7749] },
    city: "San Francisco",
    phone: "+1-415-555-7777",
    email: "sophia.chen@ucsf.edu"
  },

  // Las Vegas
  {
    name: "Dr. Daniel Kim",
    specialty: "Cardiologist",
    contact: "+1-702-555-8888",
    experience: 11,
    hospital: "Valley Hospital Medical Center",
    location: { type: "Point", coordinates: [-115.1398, 36.1699] },
    city: "Las Vegas",
    phone: "+1-702-555-8888",
    email: "daniel.kim@valleyhospital.org"
  },

  // Delhi
  {
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiologist",
    contact: "+91-11-555-1234",
    experience: 20,
    hospital: "AIIMS Delhi",
    location: { type: "Point", coordinates: [77.1025, 28.7041] },
    city: "Delhi",
    phone: "+91-11-555-1234",
    email: "rajesh.kumar@aiimsdelhi.com"
  },
  {
    name: "Dr. Vikram Singh",
    specialty: "Cardiologist",
    contact: "+91-11-555-7890",
    experience: 17,
    hospital: "Max Super Speciality Hospital",
    location: { type: "Point", coordinates: [77.1025, 28.7041] },
    city: "Delhi",
    phone: "+91-11-555-7890",
    email: "vikram.singh@maxdelhi.com"
  },
  {
    name: "Dr. Anjali Verma",
    specialty: "Cardiologist",
    contact: "+91-11-555-7891",
    experience: 15,
    hospital: "Apollo Hospital Delhi",
    location: { type: "Point", coordinates: [77.1025, 28.7041] },
    city: "Delhi",
    phone: "+91-11-555-7891",
    email: "anjali.verma@apollodelhi.com"
  },

  // Mumbai
  {
    name: "Dr. Priya Sharma",
    specialty: "Cardiologist",
    contact: "+91-22-555-5678",
    experience: 16,
    hospital: "Apollo Hospitals Mumbai",
    location: { type: "Point", coordinates: [72.8777, 19.0760] },
    city: "Mumbai",
    phone: "+91-22-555-5678",
    email: "priya.sharma@apollomumbai.com"
  },
  {
    name: "Dr. Arjun Desai",
    specialty: "Cardiologist",
    contact: "+91-22-555-4444",
    experience: 15,
    hospital: "Kokilaben Dhirubhai Ambani Hospital Mumbai",
    location: { type: "Point", coordinates: [72.8311, 19.1363] },
    city: "Mumbai",
    phone: "+91-22-555-4444",
    email: "arjun.desai@kokilabenhospital.com"
  },
  {
    name: "Dr. Nandini Shah",
    specialty: "Cardiologist",
    contact: "+91-22-555-7777",
    experience: 16,
    hospital: "Tata Memorial Hospital Mumbai",
    location: { type: "Point", coordinates: [72.8376, 19.0014] },
    city: "Mumbai",
    phone: "+91-22-555-7777",
    email: "nandini.shah@tatamemorial.com"
  },

  // Bangalore
  {
    name: "Dr. Anil Gupta",
    specialty: "Cardiologist",
    contact: "+91-80-555-9012",
    experience: 13,
    hospital: "Manipal Hospital Bangalore",
    location: { type: "Point", coordinates: [77.5946, 12.9716] },
    city: "Bangalore",
    phone: "+91-80-555-9012",
    email: "anil.gupta@manipalbangalore.com"
  },
  {
    name: "Dr. Meera Iyer",
    specialty: "Cardiologist",
    contact: "+91-80-555-3333",
    experience: 12,
    hospital: "Fortis Hospital Bangalore",
    location: { type: "Point", coordinates: [77.6000, 12.9716] },
    city: "Bangalore",
    phone: "+91-80-555-3333",
    email: "meera.iyer@fortisbangalore.com"
  },
  {
    name: "Dr. Ravi Kumar",
    specialty: "Cardiologist",
    contact: "+91-80-555-3334",
    experience: 14,
    hospital: "Apollo Hospital Bangalore",
    location: { type: "Point", coordinates: [77.5946, 12.9716] },
    city: "Bangalore",
    phone: "+91-80-555-3334",
    email: "ravi.kumar@apollobangalore.com"
  },

  // Chennai
  {
    name: "Dr. Lakshmi Narayanan",
    specialty: "Cardiologist",
    contact: "+91-44-555-1111",
    experience: 18,
    hospital: "Apollo Hospitals Chennai",
    location: { type: "Point", coordinates: [80.2707, 13.0827] },
    city: "Chennai",
    phone: "+91-44-555-1111",
    email: "lakshmi.narayanan@apollocennai.com"
  },
  {
    name: "Dr. Venkatesh Iyer",
    specialty: "Cardiologist",
    contact: "+91-44-555-1112",
    experience: 16,
    hospital: "Fortis Malar Hospital",
    location: { type: "Point", coordinates: [80.2707, 13.0827] },
    city: "Chennai",
    phone: "+91-44-555-1112",
    email: "venkatesh.iyer@fortismalar.com"
  },

  // Kolkata
  {
    name: "Dr. Subhash Chandra",
    specialty: "Cardiologist",
    contact: "+91-33-555-2222",
    experience: 19,
    hospital: "Apollo Gleneagles Hospital",
    location: { type: "Point", coordinates: [88.3639, 22.5726] },
    city: "Kolkata",
    phone: "+91-33-555-2222",
    email: "subhash.chandra@apollokolkata.com"
  },

  // Hyderabad
  {
    name: "Dr. Prasad Reddy",
    specialty: "Cardiologist",
    contact: "+91-40-555-3333",
    experience: 15,
    hospital: "Apollo Hospital Hyderabad",
    location: { type: "Point", coordinates: [78.4867, 17.3850] },
    city: "Hyderabad",
    phone: "+91-40-555-3333",
    email: "prasad.reddy@apollohyderabad.com"
  },

  // Pune
  {
    name: "Dr. Amit Joshi",
    specialty: "Cardiologist",
    contact: "+91-20-555-4444",
    experience: 13,
    hospital: "Ruby Hall Clinic",
    location: { type: "Point", coordinates: [73.8567, 18.5204] },
    city: "Pune",
    phone: "+91-20-555-4444",
    email: "amit.joshi@rubyhall.com"
  },

  // Ahmedabad
  {
    name: "Dr. Rajesh Patel",
    specialty: "Cardiologist",
    contact: "+91-79-555-5555",
    experience: 17,
    hospital: "Apollo Hospital Ahmedabad",
    location: { type: "Point", coordinates: [72.5714, 23.0225] },
    city: "Ahmedabad",
    phone: "+91-79-555-5555",
    email: "rajesh.patel@apolloahmedabad.com"
  },

  // Jaipur
  {
    name: "Dr. Sunil Sharma",
    specialty: "Cardiologist",
    contact: "+91-141-555-6666",
    experience: 14,
    hospital: "Fortis Escorts Hospital Jaipur",
    location: { type: "Point", coordinates: [75.7873, 26.9124] },
    city: "Jaipur",
    phone: "+91-141-555-6666",
    email: "sunil.sharma@fortisjaipur.com"
  },

  // Lucknow
  {
    name: "Dr. Manoj Singh",
    specialty: "Cardiologist",
    contact: "+91-522-555-7777",
    experience: 16,
    hospital: "Medanta Hospital Lucknow",
    location: { type: "Point", coordinates: [80.9462, 26.8467] },
    city: "Lucknow",
    phone: "+91-522-555-7777",
    email: "manoj.singh@medantalucknow.com"
  },

  // Chandigarh
  {
    name: "Dr. Gurpreet Kaur",
    specialty: "Cardiologist",
    contact: "+91-172-555-8888",
    experience: 12,
    hospital: "PGIMER Chandigarh",
    location: { type: "Point", coordinates: [76.7794, 30.7333] },
    city: "Chandigarh",
    phone: "+91-172-555-8888",
    email: "gurpreet.kaur@pgimer.edu.in"
  },

  // Hubli
  {
    name: "Dr. Sunita Patel",
    specialty: "Cardiologist",
    contact: "+91-836-555-3456",
    experience: 11,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3456",
    email: "sunita.patel@kleshubli.com"
  },
  {
    name: "Dr. Rajesh Kulkarni",
    specialty: "Cardiologist",
    contact: "+91-836-555-3461",
    experience: 14,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3461",
    email: "rajesh.kulkarni@kleshubli.com"
  },
  {
    name: "Dr. Anil Kumar",
    specialty: "Cardiologist",
    contact: "+91-836-555-3457",
    experience: 13,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3457",
    email: "anil.kumar@kleshubli.com"
  },
  {
    name: "Dr. Priya Desai",
    specialty: "Cardiologist",
    contact: "+91-836-555-3458",
    experience: 8,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3458",
    email: "priya.desai@kleshubli.com"
  },
  {
    name: "Dr. Rajesh Sharma",
    specialty: "Cardiologist",
    contact: "+91-836-555-3459",
    experience: 15,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3459",
    email: "rajesh.sharma@kleshubli.com"
  },
  {
    name: "Dr. Meera Iyer",
    specialty: "Cardiologist",
    contact: "+91-836-555-3460",
    experience: 12,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3460",
    email: "meera.iyer@kleshubli.com"
  },
  {
    name: "Dr. Arvind Shetty",
    specialty: "Cardiologist",
    contact: "+91-836-555-3462",
    experience: 14,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3462",
    email: "arvind.shetty@kleshubli.com"
  },
  {
    name: "Dr. Kavya Rao",
    specialty: "Cardiologist",
    contact: "+91-836-555-3463",
    experience: 11,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3463",
    email: "kavya.rao@kleshubli.com"
  },
  {
    name: "Dr. Manjunath Patil",
    specialty: "Cardiologist",
    contact: "+91-836-555-3464",
    experience: 13,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3464",
    email: "manjunath.patil@kleshubli.com"
  },
  {
    name: "Dr. Sneha Kulkarni",
    specialty: "Cardiologist",
    contact: "+91-836-555-3465",
    experience: 10,
    hospital: "KLES Hospital Hubli",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubli",
    phone: "+91-836-555-3465",
    email: "sneha.kulkarni@kleshubli.com"
  },

  // Hubballi (additional doctors)
  {
    name: "Dr. Vijay Kumar",
    specialty: "Cardiologist",
    contact: "+91-836-555-3466",
    experience: 17,
    hospital: "SDM Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3466",
    email: "vijay.kumar@sdmhubballi.com"
  },
  {
    name: "Dr. Anjali Sharma",
    specialty: "Cardiologist",
    contact: "+91-836-555-3467",
    experience: 9,
    hospital: "Apollo Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3467",
    email: "anjali.sharma@apollohubballi.com"
  },
  {
    name: "Dr. Ramesh Singh",
    specialty: "Cardiologist",
    contact: "+91-836-555-3468",
    experience: 12,
    hospital: "Fortis Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3468",
    email: "ramesh.singh@fortishubballi.com"
  },
  {
    name: "Dr. Priya Jain",
    specialty: "Cardiologist",
    contact: "+91-836-555-3469",
    experience: 14,
    hospital: "Manipal Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3469",
    email: "priya.jain@manipalhubballi.com"
  },
  {
    name: "Dr. Karan Reddy",
    specialty: "Cardiologist",
    contact: "+91-836-555-3470",
    experience: 11,
    hospital: "Columbia Asia Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3470",
    email: "karan.reddy@columbiaasiahubballi.com"
  },
  {
    name: "Dr. Neha Gupta",
    specialty: "Cardiologist",
    contact: "+91-836-555-3471",
    experience: 8,
    hospital: "KLES Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3471",
    email: "neha.gupta@kleshubballi.com"
  },
  {
    name: "Dr. Amit Patel",
    specialty: "Cardiologist",
    contact: "+91-836-555-3472",
    experience: 16,
    hospital: "SDM Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3472",
    email: "amit.patel@sdmhubballi.com"
  },
  {
    name: "Dr. Swati Rao",
    specialty: "Cardiologist",
    contact: "+91-836-555-3473",
    experience: 13,
    hospital: "Apollo Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3473",
    email: "swati.rao@apollohubballi.com"
  },
  {
    name: "Dr. Rohit Kumar",
    specialty: "Cardiologist",
    contact: "+91-836-555-3474",
    experience: 10,
    hospital: "Fortis Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3474",
    email: "rohit.kumar@fortishubballi.com"
  },
  {
    name: "Dr. Megha Singh",
    specialty: "Cardiologist",
    contact: "+91-836-555-3475",
    experience: 15,
    hospital: "Manipal Hospital Hubballi",
    location: { type: "Point", coordinates: [75.1239, 15.3647] },
    city: "Hubballi",
    phone: "+91-836-555-3475",
    email: "megha.singh@manipalhubballi.com"
  },

  // Dharwad
  {
    name: "Dr. Ramesh Patel",
    specialty: "Cardiologist",
    contact: "+91-836-555-1111",
    experience: 9,
    hospital: "SDM Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-1111",
    email: "ramesh.patel@sdmdharwad.com"
  },
  {
    name: "Dr. Suresh Nayak",
    specialty: "Cardiologist",
    contact: "+91-836-555-1112",
    experience: 14,
    hospital: "SDM Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-1112",
    email: "suresh.nayak@sdmdharwad.com"
  },
  {
    name: "Dr. Kavita Rao",
    specialty: "Cardiologist",
    contact: "+91-836-555-1113",
    experience: 10,
    hospital: "SDM Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-1113",
    email: "kavita.rao@sdmdharwad.com"
  },
  {
    name: "Dr. Manoj Kulkarni",
    specialty: "Cardiologist",
    contact: "+91-836-555-1114",
    experience: 16,
    hospital: "SDM Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-1114",
    email: "manoj.kulkarni@sdmdharwad.com"
  },
  {
    name: "Dr. Lakshmi Bhat",
    specialty: "Cardiologist",
    contact: "+91-836-555-1115",
    experience: 11,
    hospital: "SDM Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-1115",
    email: "lakshmi.bhat@sdmdharwad.com"
  },
  {
    name: "Dr. Arjun Rao",
    specialty: "Cardiologist",
    contact: "+91-836-555-2222",
    experience: 13,
    hospital: "Apollo Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-2222",
    email: "arjun.rao@apollodharwad.com"
  },
  {
    name: "Dr. Priya Singh",
    specialty: "Cardiologist",
    contact: "+91-836-555-3333",
    experience: 10,
    hospital: "Fortis Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-3333",
    email: "priya.singh@fortisdharwad.com"
  },
  {
    name: "Dr. Vikram Joshi",
    specialty: "Cardiologist",
    contact: "+91-836-555-4444",
    experience: 12,
    hospital: "Manipal Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-4444",
    email: "vikram.joshi@manipaldharwad.com"
  },
  {
    name: "Dr. Nandini Gupta",
    specialty: "Cardiologist",
    contact: "+91-836-555-5555",
    experience: 9,
    hospital: "Columbia Asia Hospital Dharwad",
    location: { type: "Point", coordinates: [75.0067, 15.4589] },
    city: "Dharwad",
    phone: "+91-836-555-5555",
    email: "nandini.gupta@columbiaasiadharwad.com"
  },

  // Belgaum
  {
    name: "Dr. Suresh Rao",
    specialty: "Cardiologist",
    contact: "+91-831-555-2222",
    experience: 8,
    hospital: "KLE Hospital Belgaum",
    location: { type: "Point", coordinates: [74.5050, 15.8497] },
    city: "Belgaum",
    phone: "+91-831-555-2222",
    email: "suresh.rao@klebelgaum.com"
  },

  // Gurgaon
  {
    name: "Dr. Kavita Jain",
    specialty: "Cardiologist",
    contact: "+91-124-555-5555",
    experience: 14,
    hospital: "Medanta Hospital Gurgaon",
    location: { type: "Point", coordinates: [77.0266, 28.4595] },
    city: "Gurgaon",
    phone: "+91-124-555-5555",
    email: "kavita.jain@medantahospital.com"
  },

  // Vellore
  {
    name: "Dr. Rajan Mathew",
    specialty: "Cardiologist",
    contact: "+91-416-555-6666",
    experience: 19,
    hospital: "Christian Medical College Vellore",
    location: { type: "Point", coordinates: [79.1319, 12.9165] },
    city: "Vellore",
    phone: "+91-416-555-6666",
    email: "rajan.mathew@cmcvellore.com"
  },

  // London
  {
    name: "Dr. James Thompson",
    specialty: "Cardiologist",
    contact: "+44-20-555-9999",
    experience: 22,
    hospital: "Royal Brompton Hospital",
    location: { type: "Point", coordinates: [-0.1749, 51.4988] },
    city: "London",
    phone: "+44-20-555-9999",
    email: "james.thompson@rbht.nhs.uk"
  },

  // Sydney
  {
    name: "Dr. Emma Wilson",
    specialty: "Cardiologist",
    contact: "+61-2-555-0000",
    experience: 15,
    hospital: "Royal Prince Alfred Hospital",
    location: { type: "Point", coordinates: [151.2093, -33.8688] },
    city: "Sydney",
    phone: "+61-2-555-0000",
    email: "emma.wilson@slhd.nsw.gov.au"
  },

  // Toronto
  {
    name: "Dr. Michael Chen",
    specialty: "Cardiologist",
    contact: "+1-416-555-1111",
    experience: 18,
    hospital: "Toronto General Hospital",
    location: { type: "Point", coordinates: [-79.3832, 43.6532] },
    city: "Toronto",
    phone: "+1-416-555-1111",
    email: "michael.chen@uhn.ca"
  },

  // Dubai
  {
    name: "Dr. Ahmed Al-Rashid",
    specialty: "Cardiologist",
    contact: "+971-4-555-2222",
    experience: 16,
    hospital: "Cleveland Clinic Abu Dhabi",
    location: { type: "Point", coordinates: [54.3773, 24.4539] },
    city: "Dubai",
    phone: "+971-4-555-2222",
    email: "ahmed.alrashid@clevalandclinicabudhabi.ae"
  }
];

const addDoctors = async () => {
  try {
    console.log("MONGO_URI used:", process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Clear existing doctors
    await Doctor.deleteMany({});
    console.log("Cleared existing doctors");

    for (const doctor of doctors) {
      const newDoctor = new Doctor(doctor);
      await newDoctor.save();
      console.log(`Added doctor: ${doctor.name}`);
    }

    console.log("All doctors added successfully");
  } catch (error) {
    console.error("Error adding doctors:", error);
  } finally {
    mongoose.disconnect();
  }
};

addDoctors();
