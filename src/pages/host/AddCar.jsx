import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isSupabaseConfigured } from '../../lib/supabase';
import { CITIES, CATEGORIES } from '../../data/mockCars';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Reveal from '../../components/motion/Reveal';
import confetti from 'canvas-confetti';
import {
  Car,
  Gauge,
  Image as ImageIcon,
  DollarSign,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Plus,
  UploadCloud
} from 'lucide-react';

const INPUT_CLASS = 'w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors';

export default function AddCar() {
  const { addCar, uploadCarImage } = useCars();
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [imageUploading, setImageUploading] = useState(false);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    brand: 'Mercedes-AMG',
    model: 'GT 63 S 4-Door Coupe',
    year: 2025,
    category: 'Supercar',
    location: 'Bengaluru',
    address: 'Indiranagar 100ft Road, Bengaluru',
    tagline: 'V8 Biturbo luxury grand tourer',
    transmission: 'Automatic (9G-MCT)',
    fuel: 'Petrol (V8 Biturbo)',
    horsepower: '630 HP',
    acceleration: '3.2s (0-100)',
    topSpeed: '315 km/h',
    mileage: '8.8 km/l',
    seats: 4,
    doors: 4,
    pricePerDay: 29000,
    deposit: 35000,
    deliveryFee: 1500,
    images: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=80"
    ],
    features: [
      "Burmester High-End 3D Surround Sound",
      "AMG Performance Exhaust",
      "Airmatic Dynamic Air Suspension",
      "Panoramic Glass Sunroof",
      "360 Degree Camera with 3D View",
      "Wireless Apple CarPlay & Android Auto"
    ],
    description: "Mint condition Mercedes-AMG GT 63 S with 4.0-litre handcrafted twin-turbo V8. Pristine ceramic-coated exterior and exclusive Nappa leather interior.",
    guidelines: "Strictly no smoking. High-octane fuel (XP95 or XP100) receipts required upon return."
  });

  const [newFeatureText, setNewFeatureText] = useState('');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNext = () => setStep(prev => Math.min(prev + 1, 6));
  const handlePrev = () => setStep(prev => Math.max(prev - 1, 1));

  const handleAddFeature = () => {
    if (newFeatureText.trim()) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeatureText.trim()]
      }));
      setNewFeatureText('');
    }
  };

  const handleRemoveFeature = (idx) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== idx)
    }));
  };

  const handleAddCustomImage = () => {
    if (customImageUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, customImageUrl.trim()]
      }));
      setCustomImageUrl('');
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Client-side validation: only images, reasonable size.
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      addToast({ title: 'Invalid file type', message: 'Please upload a JPEG, PNG or WebP image.', type: 'error' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      addToast({ title: 'File too large', message: 'Maximum image size is 5 MB.', type: 'error' });
      return;
    }

    if (!isSupabaseConfigured) {
      addToast({ title: 'Storage not configured', message: 'Add your Supabase keys to enable uploads.', type: 'warning' });
      return;
    }

    setImageUploading(true);
    try {
      const url = await uploadCarImage(file, {
        ownerId: currentUser?.id,
        carId: 'new-' + Date.now()
      });
      setFormData((prev) => ({ ...prev, images: [...prev.images, url] }));
      addToast({ title: 'Image uploaded', message: 'Photo added to your gallery.', type: 'success' });
    } catch (err) {
      addToast({ title: 'Upload failed', message: err.message, type: 'error' });
    } finally {
      setImageUploading(false);
      e.target.value = '';
    }
  };

  const handlePublishCar = async () => {
    setIsSubmitting(true);
    const created = await addCar(formData);
    setIsSubmitting(false);
    if (!created) return; // failure toast already shown by context
    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (e) {
      console.log(e);
    }
    navigate('/host/my-cars');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-16">
      <div>
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="superhost" size="sm">List Your Car</Badge>
          <span className="kicker text-slate-500">Wizard Step {step} / 6</span>
        </div>
        <h1 className="display text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
          List Your Vehicle on DriveShare
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-3">
          {step === 1 ? "Basic Details" :
            step === 2 ? "Specifications & Performance" :
            step === 3 ? "Photos & Gallery" :
            step === 4 ? "Daily Rate & Pricing" :
            step === 5 ? "Features & House Rules" : "Review & Publish"}
        </p>
      </div>

      <div className="grid grid-cols-6 gap-2.5">
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <div
            key={s}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              step >= s ? 'bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-400 shadow-glow-cyan' : 'bg-dark-800'
            }`}
          />
        ))}
      </div>

      <Reveal>
        <div className="p-6 sm:p-10 rounded-3xl glass-card shadow-card">
          {/* STEP 1: BASIC DETAILS */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <Car className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <span className="kicker text-slate-500 block">Step 01</span>
                  <h3 className="display text-lg text-white tracking-tight">Vehicle Identity & Location</h3>
                </div>
                <span className="display text-2xl font-black text-white/[0.04] select-none">01</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Make / Brand
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Porsche, BMW, Mercedes-Benz"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Model Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 911 Carrera S, M4 Competition"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Model Year
                  </label>
                  <input
                    type="number"
                    required
                    min="2018"
                    max="2026"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className={`${INPUT_CLASS} cursor-pointer`}
                  >
                    {CATEGORIES.filter(c => c.id !== 'all').map(c => (
                      <option key={c.id} value={c.id} className="bg-dark-900">{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    City
                  </label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className={`${INPUT_CLASS} cursor-pointer`}
                  >
                    {CITIES.map(city => (
                      <option key={city} value={city} className="bg-dark-900">{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="kicker text-slate-400 block mb-1.5">
                  Exact Pickup Location / Hub Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="Indiranagar 100ft Road, Bengaluru"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          )}

          {/* STEP 2: SPECIFICATIONS */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <Gauge className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <span className="kicker text-slate-500 block">Step 02</span>
                  <h3 className="display text-lg text-white tracking-tight">Powertrain & Performance Specs</h3>
                </div>
                <span className="display text-2xl font-black text-white/[0.04] select-none">02</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Transmission
                  </label>
                  <input
                    type="text"
                    value={formData.transmission}
                    onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Fuel Type / Battery
                  </label>
                  <input
                    type="text"
                    value={formData.fuel}
                    onChange={(e) => setFormData({ ...formData, fuel: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Horsepower (HP)
                  </label>
                  <input
                    type="text"
                    value={formData.horsepower}
                    onChange={(e) => setFormData({ ...formData, horsepower: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    0-100 km/h Acceleration
                  </label>
                  <input
                    type="text"
                    value={formData.acceleration}
                    onChange={(e) => setFormData({ ...formData, acceleration: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Top Speed
                  </label>
                  <input
                    type="text"
                    value={formData.topSpeed}
                    onChange={(e) => setFormData({ ...formData, topSpeed: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Seats
                  </label>
                  <input
                    type="number"
                    min="2"
                    max="8"
                    value={formData.seats}
                    onChange={(e) => setFormData({ ...formData, seats: Number(e.target.value) })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Mileage / Battery Range
                  </label>
                  <input
                    type="text"
                    value={formData.mileage}
                    onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PHOTOS */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <ImageIcon className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <span className="kicker text-slate-500 block">Step 03</span>
                  <h3 className="display text-lg text-white tracking-tight">High-Resolution Photo Gallery</h3>
                </div>
                <span className="display text-2xl font-black text-white/[0.04] select-none">03</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {formData.images.map((img, idx) => (
                  <div key={idx} className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-dark-950 border border-white/10 car-zoom">
                    <img src={img} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-dark-900/80 text-[10px] text-white font-mono border border-white/10">
                      Photo {idx + 1}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <input
                  type="url"
                  placeholder="Paste image URL (e.g. Unsplash / CDN link)"
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                  className={`${INPUT_CLASS} flex-1`}
                />
                <Button variant="secondary" size="sm" icon={Plus} onClick={handleAddCustomImage}>
                  Add Photo URL
                </Button>
              </div>

              <label className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-white/15 hover:border-cyan-500/50 cursor-pointer transition-all bg-dark-950/40 text-xs text-slate-300">
                <UploadCloud className="w-4 h-4 text-cyan-400" />
                <span>{imageUploading ? 'Uploading...' : 'Upload image from device (JPEG / PNG / WebP, max 5MB)'}</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
          )}

          {/* STEP 4: PRICING */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <span className="kicker text-slate-500 block">Step 04</span>
                  <h3 className="display text-lg text-white tracking-tight">Daily Rental Rate & Security Deposit</h3>
                </div>
                <span className="display text-2xl font-black text-white/[0.04] select-none">04</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Daily Rental Rate (₹ INR)
                  </label>
                  <input
                    type="number"
                    required
                    min="2000"
                    step="500"
                    value={formData.pricePerDay}
                    onChange={(e) => setFormData({ ...formData, pricePerDay: Number(e.target.value) })}
                    className={`${INPUT_CLASS} font-mono font-bold`}
                  />
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Refundable Deposit (₹ INR)
                  </label>
                  <input
                    type="number"
                    required
                    min="5000"
                    step="1000"
                    value={formData.deposit}
                    onChange={(e) => setFormData({ ...formData, deposit: Number(e.target.value) })}
                    className={`${INPUT_CLASS} font-mono font-bold`}
                  />
                </div>

                <div>
                  <label className="kicker text-slate-400 block mb-1.5">
                    Doorstep Delivery Fee (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.deliveryFee}
                    onChange={(e) => setFormData({ ...formData, deliveryFee: Number(e.target.value) })}
                    className={`${INPUT_CLASS} font-mono font-bold`}
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                <strong>Your Net Earnings:</strong> For a 3-day booking at ₹{formData.pricePerDay.toLocaleString('en-IN')}/day, you will take home <strong>₹{Math.round(formData.pricePerDay * 3 * 0.85).toLocaleString('en-IN')}</strong> directly to your bank account.
              </div>
            </div>
          )}

          {/* STEP 5: FEATURES & RULES */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <span className="kicker text-slate-500 block">Step 05</span>
                  <h3 className="display text-lg text-white tracking-tight">Features & House Guidelines</h3>
                </div>
                <span className="display text-2xl font-black text-white/[0.04] select-none">05</span>
              </div>

              <div>
                <label className="kicker text-slate-400 block mb-2">
                  Included Features & Amenities
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.features.map((feat, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs"
                    >
                      <span>{feat}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(idx)}
                        className="hover:text-rose-400 ml-1"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Carbon Ceramic Brakes, Head-Up Display..."
                    value={newFeatureText}
                    onChange={(e) => setNewFeatureText(e.target.value)}
                    className={`${INPUT_CLASS} flex-1`}
                  />
                  <Button variant="secondary" size="sm" icon={Plus} onClick={handleAddFeature}>
                    Add Feature
                  </Button>
                </div>
              </div>

              <div>
                <label className="kicker text-slate-400 block mb-1.5">
                  Host Rental Guidelines & Rules
                </label>
                <textarea
                  rows={3}
                  value={formData.guidelines}
                  onChange={(e) => setFormData({ ...formData, guidelines: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          )}

          {/* STEP 6: REVIEW & PUBLISH */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 mb-3 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="flex-1">
                  <span className="kicker text-slate-500 block">Step 06</span>
                  <h3 className="display text-lg text-white tracking-tight">Review Your Vehicle Listing</h3>
                </div>
                <span className="display text-2xl font-black text-white/[0.04] select-none">06</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-dark-950 car-zoom">
                  <img
                    src={formData.images[0]}
                    alt={formData.model}
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <span className="kicker text-cyan-400 block">{formData.brand}</span>
                  <h4 className="display text-xl text-white">{formData.model} ({formData.year})</h4>
                  <p>Location: <strong className="text-white">{formData.location}</strong> ({formData.address})</p>
                  <p>Daily Rate: <strong className="text-emerald-400 font-mono text-base font-black">₹{formData.pricePerDay.toLocaleString('en-IN')}/day</strong></p>
                  <p>Specs: {formData.horsepower} • {formData.acceleration} • {formData.transmission}</p>
                  <p>Security Deposit: ₹{formData.deposit.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-dark-950 border border-white/[0.07] space-y-1 text-xs">
                <span className="font-bold text-white block">DriveShare Instant Publishing:</span>
                <p className="text-slate-400">
                  By publishing, your vehicle immediately becomes discoverable in search results across India under your Superhost profile.
                </p>
              </div>
            </div>
          )}

          {/* Wizard Footer Navigation */}
          <div className="mt-8 pt-5 border-t border-white/[0.07] flex items-center justify-between">
            {step > 1 ? (
              <Button
                variant="secondary"
                size="sm"
                icon={ChevronLeft}
                onClick={handlePrev}
              >
                Back
              </Button>
            ) : (
              <div />
            )}

            {step < 6 ? (
              <Button
                variant="primary"
                size="md"
                icon={ChevronRight}
                iconPosition="right"
                onClick={handleNext}
              >
                Next Step
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                loading={isSubmitting}
                icon={Sparkles}
                className="bg-gradient-to-r from-cyan-600 via-cyan-500 to-cyan-400 text-dark-950 font-bold shadow-glow-cyan"
                onClick={handlePublishCar}
              >
                Publish My Car Live
              </Button>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}