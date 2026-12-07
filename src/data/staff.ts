export interface StaffMember {
  name: string;
  role: string;
  email: string;
  bio: string;
}

export const STAFF_MEMBERS: StaffMember[] = [
  {
    name: "David Dalton",
    role: "Application Engineer",
    email: "dalton.dp@ibis-usa.com",
    bio: "David comes to the IBIS team with 12+ years’ experience in the engineering field. He is truly focused on new and exciting ways to better the equipment to meet the daily needs of our customers. David takes pride in listening to the field technicians and implementing a plan to problem solve. His knowledge of the machinery also allows him to work closely with the sales team to make sure certain equipment will fit their application.",
  },
  {
    name: "Dewayne Roberts",
    role: "Operations Manager",
    email: "roberts.dl@ibis-usa.com",
    bio: "Dewayne comes to the IBIS team as our Operations Manager where he handles all production on any system that leaves our facility. Dewayne is very hands-on with the machinery, which gives him the capability to troubleshoot in the field. Along with being the Operations Manager, he oversees the shipment process from our warehouse to your location. With a construction background, he takes pride in how the machinery is packed, so that it arrives properly and intact with no damage.",
  },
  {
    name: "Christy Miller",
    role: "Administrative Support & Purchasing",
    email: "miller.cm@ibis-usa.com",
    bio: "Christy comes to the IBIS team with over 20+ years of office experience in a management role. For any of your purchasing or account questions, she is the one that you want to speak to. She takes pride in her customer service and is happy to assist you with any questions you may have. In addition to her role as Administrative Support, she assists the sales team with outside sales.",
  },
];
