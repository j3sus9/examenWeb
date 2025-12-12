import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  nombreEstablecimiento: { type: String, required: true },
  direccion: { type: String, required: true },
  coordenadas: {
    lat: { type: Number, required: true },
    lon: { type: Number, required: true }
  },
  valoracion: { type: Number, required: true, min: 0, max: 5 },
  imagenes: [{ type: String }],
  autorEmail: { type: String, required: true },
  autorNombre: { type: String, required: true },
  tokenOriginal: { type: String, required: true },
  fechaEmisionToken: { type: String },
  fechaCaducidadToken: { type: String }
}, { timestamps: true });

export default mongoose.model('Review', reviewSchema);
