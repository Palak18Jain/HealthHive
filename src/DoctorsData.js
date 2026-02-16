const doctorsData = [
  {
    id: 1,
    name: "Dr. Richard James",
    specialization: "General Physician",
    experience: 8,
    fee: 25,
    available: true,
    about:
      "Experienced general physician focused on preventive care and accurate diagnosis. Friendly and patient-first approach.",
    img: "https://media.istockphoto.com/id/2158610739/photo/handsome-male-doctor-with-stethoscope-over-neck-working-while-looking-at-camera-in-the.jpg?s=612x612&w=0&k=20&c=WWd2ujTaKfM7VU47_z_E-2YPIGlEEvJa4qVgavD4a70="
  },

  {
    id: 2,
    name: "Dr. Sarah Wilson",
    specialization: "Gynecologist",
    experience: 10,
    fee: 35,
    available: true,
    about:
      "Specialist in women’s health with 10+ years of clinical expertise. Provides safe and compassionate care.",
    img: "https://media.istockphoto.com/id/1301595548/photo/female-doctor-stock-photo.jpg?s=612x612&w=0&k=20&c=s9kTlQCWJcYmCyMwYwJfTq7jiC1NfHaXzZyGhi4fRHM="
  },

  {
    id: 3,
    name: "Dr. David Miller",
    specialization: "Dermatologist",
    experience: 6,
    fee: 30,
    available: false,
    about:
      "Expert in skin treatments, acne, allergies, and cosmetic dermatology using modern laser therapies.",
    img: "https://t3.ftcdn.net/jpg/10/61/37/22/240_F_1061372253_kqujM6mFgh2x6dyMGZIUpab7uKdfg8sX.jpg"
  },

  {
    id: 4,
    name: "Dr. Emma Brown",
    specialization: "Pediatrician",
    experience: 9,
    fee: 28,
    available: true,
    about:
      "Child specialist dedicated to providing gentle and reliable healthcare for infants and children.",
    img: "https://media.istockphoto.com/id/1193777459/photo/personal-portrait-of-asian-female-doctors-in-her-office.jpg?s=612x612&w=0&k=20&c=SuceL7TeOkECwaBx7-XKnwP5ZBGxDy01O1wWyfDHPmg="
  },

  {
    id: 5,
    name: "Dr. Michael Clark",
    specialization: "Neurologist",
    experience: 12,
    fee: 45,
    available: true,
    about:
      "Treats brain, nerve, and spine disorders with advanced diagnostics and personalized treatment plans.",
    img: "https://media.istockphoto.com/id/1346124900/photo/confident-successful-mature-doctor-at-hospital.jpg?s=612x612&w=0&k=20&c=S93n5iTDVG3_kJ9euNNUKVl9pgXTOdVQcI_oDGG-QlE="
  },

  {
    id: 6,
    name: "Dr. Olivia Taylor",
    specialization: "Cardiologist",
    experience: 11,
    fee: 40,
    available: false,
    about:
      "Heart specialist providing ECG analysis, lifestyle counseling, and cardiac rehabilitation services.",
    img: "https://as1.ftcdn.net/v2/jpg/07/90/09/54/1000_F_790095444_Zc70ZYsJpHAJiJBDaJLC2SIjvf8WA1fC.jpg"
  },

  /* ===== NEW ONES WITH EXTRA DETAILS ADDED ===== */

  {
    id: 9,
    name: "Dr. William Carter",
    specialization: "General Physician",
    experience: 7,
    fee: 26,
    available: true,
    about:
      "Focuses on family medicine and preventive healthcare with strong diagnostic accuracy.",
    img: "data:image/jpeg;base64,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"
  },

  {
    id: 10,
    name: "Dr. Ava Rodriguez",
    specialization: "Gynecologist",
    experience: 9,
    fee: 33,
    available: false,
    about:
      "Provides complete women’s healthcare including prenatal, postnatal, and fertility guidance.",
    img: "data:image/jpeg;base64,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"
  },

  {
    id: 11,
    name: "Dr. Mason Perez",
    specialization: "Dermatologist",
    experience: 5,
    fee: 27,
    available: true,
    about:
      "Treats skin allergies, pigmentation issues, and cosmetic skin concerns with modern techniques.",
    img: "https://thumbs.dreamstime.com/b/african-male-doctor-happy-tablet-computer-34481166.jpg"
  },

  {
    id: 12,
    name: "Dr. Emily Turner",
    specialization: "Pediatrician",
    experience: 8,
    fee: 29,
    available: true,
    about:
      "Caring pediatrician ensuring healthy growth and vaccinations for children of all ages.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT67S-Kq1GmFYaxCGKx_JN2Quu0h36vp8Cdzw&s"
  },

  {
    id: 13,
    name: "Dr. Alexander Morris",
    specialization: "Neurologist",
    experience: 13,
    fee: 48,
    available: false,
    about:
      "Specializes in migraines, epilepsy, and neuro-disorders with evidence-based treatment.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlpS_McHl9vhNlK6woRyKggMAAFEfxt2xOfQ&s"
  },

  {
    id: 14,
    name: "Dr. Grace Collins",
    specialization: "Cardiologist",
    experience: 10,
    fee: 41,
    available: true,
    about:
      "Provides heart checkups, ECG, and lifestyle management for long-term cardiac health.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7ufD0AVKllIghJDJe_DVpNBGmTc2poZBvbw&s"
  },

  {
    id: 15,
    name: "Dr. Logan Stewart",
    specialization: "Orthopedic",
    experience: 6,
    fee: 31,
    available: true,
    about:
      "Treats bone, joint, and sports injuries with surgical and physiotherapy solutions.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaIPNhbRFmFlSQopMpthiadDcCsjXAStFfdQ&s"
  },

  {
    id: 16,
    name: "Dr. Chloe Simmons",
    specialization: "Gastroenterologist",
    experience: 9,
    fee: 36,
    available: false,
    about:
      "Expert in digestive issues including liver disorders, ulcers, and stomach infections.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS76EzmQfR9rdMGafmc6703jktTL-8S6PkFnQ&s"
  },

  {
    id: 17,
    name: "Dr. Sebastian Reed",
    specialization: "General Physician",
    experience: 7,
    fee: 24,
    available: true,
    about:
      "Family doctor focused on quick diagnosis and personalized treatment for everyday illnesses.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLU7h0cdnX8yFq-73gpabJjRLSJDVu7oQZ4w&s"
  },

  {
    id: 18,
    name: "Dr. Lily Bennett",
    specialization: "Pediatrician",
    experience: 8,
    fee: 27,
    available: true,
    about:
      "Friendly and patient pediatric care ensuring children feel comfortable during visits.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThz7j92SRWribxfxR_qMYgRnBcbXr4m5QBJw&s"
  },

  {
    id: 19,
    name: "Dr. Matthew Brooks",
    specialization: "Cardiologist",
    experience: 14,
    fee: 50,
    available: false,
    about:
      "Senior cardiologist experienced in angiography, bypass care, and preventive heart treatment.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMscqsqboFQh3Kyq7VpnsSwf_b4p15NRY9IRXlcJaKCg&s"
  },

  {
    id: 20,
    name: "Dr. Zoe Foster",
    specialization: "Dermatologist",
    experience: 5,
    fee: 26,
    available: true,
    about:
      "Specializes in acne treatment, skin glow therapies, and cosmetic dermatology.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpl69l9QTotvkYqjyt9f-mtMmSrah-E5trZw&s"
  }
];

export default doctorsData;
