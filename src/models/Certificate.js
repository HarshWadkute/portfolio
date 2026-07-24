import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide a title for the certificate"],
  },
  issuer: {
    type: String,
    required: [true, "Please provide the issuer"],
  },
  date: {
    type: Date,
    required: false,
  },
  imageUrl: {
    type: String,
    required: false,
  },
  credentialUrl: {
    type: String,
    required: false,
  }
}, { timestamps: true });

export default mongoose.models.Certificate || mongoose.model("Certificate", CertificateSchema);
