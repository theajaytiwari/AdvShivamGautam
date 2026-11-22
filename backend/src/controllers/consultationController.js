// In-memory store for consultation requests (can be connected to MongoDB/PostgreSQL)
const consultations = [];

export const submitConsultation = async (req, res) => {
  try {
    const { fullName, email, phone, caseType, courtJurisdiction, urgency, description } = req.body;

    // Basic validation
    if (!fullName || !email || !phone || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, email, phone, and brief case details.'
      });
    }

    const newConsultation = {
      id: `REQ-${Date.now()}`,
      fullName,
      email,
      phone,
      caseType: caseType || 'General Consultation',
      courtJurisdiction: courtJurisdiction || 'Supreme Court of India',
      urgency: urgency || 'Standard',
      description,
      status: 'Pending Review',
      createdAt: new Date().toISOString()
    };

    consultations.unshift(newConsultation);

    console.log(`[NEW CONSULTATION] ${newConsultation.id} from ${fullName} (${email}) - ${caseType}`);

    return res.status(201).json({
      success: true,
      message: 'Consultation request submitted successfully. Advocate Shivam Gautam will review your matter and connect with you shortly.',
      data: {
        referenceId: newConsultation.id,
        createdAt: newConsultation.createdAt
      }
    });
  } catch (error) {
    console.error('Error handling consultation request:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error while processing your request. Please call Advocate Shivam Gautam directly at +91 877 011 3680.'
    });
  }
};

export const getConsultations = async (req, res) => {
  return res.status(200).json({
    success: true,
    count: consultations.length,
    data: consultations
  });
};
