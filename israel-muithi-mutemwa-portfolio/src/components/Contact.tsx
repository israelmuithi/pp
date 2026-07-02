import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Terminal,
  Link as LinkIcon,
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
  UploadCloud,
  Trash2,
  Phone
} from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setAttachedImage(event.target.result as string);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setAttachedImage(event.target.result as string);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const removeImage = () => {
    setAttachedImage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setAttachedImage(null);

      setTimeout(() => {
        setIsSuccess(false);
      }, 3500);
    }, 1800);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("israelmuithi@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("0799815554");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-16 pt-8"
    >
      {/* Page Header */}
      <section className="max-w-2xl text-center md:text-left space-y-4">
        <h1 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tight">
          Initiate Protocol
        </h1>
        <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          Ready to build something exceptional? Submit your parameters below or connect via secure channels.
        </p>
      </section>

      {/* Grid of form and social links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Socials & Branding */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-8">
          <div className="space-y-4">
            <h2 className="font-sans text-3xl font-extrabold text-on-surface leading-tight">
              Let&apos;s build <br />
              <span className="text-secondary bg-gradient-to-r from-[#adc6ff] to-[#4cd7f6] bg-clip-text text-transparent">
                the future
              </span>{" "}
              together.
            </h2>
            <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
              Have a complex project in mind? Looking for architectural consultation? Reach out and
              let&apos;s discuss how artisanal engineering can elevate your product.
            </p>
          </div>

          {/* Social Bento Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* GitHub Card */}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="glass-card flex flex-col justify-between p-6 rounded-2xl group transition-all aspect-square cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <Terminal className="text-secondary group-hover:scale-110 transition-transform" size={28} />
                <span className="font-mono text-[10px] text-on-surface-variant group-hover:text-primary transition-all">
                  ↗
                </span>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[10px] text-on-surface-variant tracking-wider uppercase">
                  Source
                </p>
                <h3 className="font-sans text-[18px] font-bold text-on-surface">GitHub</h3>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="glass-card flex flex-col justify-between p-6 rounded-2xl group transition-all aspect-square cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <LinkIcon className="text-secondary group-hover:scale-110 transition-transform" size={28} />
                <span className="font-mono text-[10px] text-on-surface-variant group-hover:text-primary transition-all">
                  ↗
                </span>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[10px] text-on-surface-variant tracking-wider uppercase">
                  Network
                </p>
                <h3 className="font-sans text-[18px] font-bold text-on-surface">LinkedIn</h3>
              </div>
            </a>

            {/* Direct Contact Details Grid */}
            <div
              onClick={handleCopyEmail}
              className="col-span-2 sm:col-span-1 glass-card p-4 rounded-2xl flex items-center justify-between group cursor-pointer border border-outline-variant/30 hover:border-tertiary/40"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary border border-tertiary/20 group-hover:scale-105 transition-transform">
                  <Mail size={18} />
                </div>
                <div className="space-y-0.5">
                  <p className="font-mono text-[9px] text-on-surface-variant tracking-wider uppercase">
                    Email Direct
                  </p>
                  <h3 className="font-mono text-xs font-bold text-on-surface truncate max-w-[130px] sm:max-w-[180px]">
                    israelmuithi@gmail.com
                  </h3>
                </div>
              </div>
              <div className="text-on-surface-variant group-hover:text-tertiary transition-colors mr-1">
                {copied ? <Check className="text-green-400" size={14} /> : <Copy size={14} />}
              </div>
            </div>

            <div
              onClick={handleCopyPhone}
              className="col-span-2 sm:col-span-1 glass-card p-4 rounded-2xl flex items-center justify-between group cursor-pointer border border-outline-variant/30 hover:border-secondary/40"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20 group-hover:scale-105 transition-transform">
                  <Phone size={18} />
                </div>
                <div className="space-y-0.5">
                  <p className="font-mono text-[9px] text-on-surface-variant tracking-wider uppercase">
                    Phone Direct
                  </p>
                  <h3 className="font-mono text-xs font-bold text-on-surface">
                    0799815554
                  </h3>
                </div>
              </div>
              <div className="text-on-surface-variant group-hover:text-secondary transition-colors mr-1">
                {copiedPhone ? <Check className="text-green-400" size={14} /> : <Copy size={14} />}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Terminal Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/40 shadow-2xl relative">
            {/* Terminal Top Window Bar */}
            <div className="flex items-center gap-2 mb-6 border-b border-outline-variant/20 pb-4">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              <span className="ml-2 font-mono text-[11px] text-outline/80 font-semibold">
                contact_handler.py
              </span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Identifier (Name) */}
              <div className="space-y-2">
                <label className="font-mono text-[11px] font-bold text-primary tracking-wider uppercase block">
                  Identifier
                </label>
                <div className="relative border border-outline-variant/30 focus-within:border-secondary rounded-xl bg-surface-container-lowest overflow-hidden transition-all glow-input">
                  <input
                    type="text"
                    required
                    placeholder="E.g. Alan Turing"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-transparent border-none outline-none ring-0 text-on-surface p-4 font-mono text-sm placeholder:text-outline/40 focus:ring-0"
                  />
                </div>
              </div>

              {/* Protocol (Email) */}
              <div className="space-y-2">
                <label className="font-mono text-[11px] font-bold text-primary tracking-wider uppercase block">
                  Signal Origin (Email)
                </label>
                <div className="relative border border-outline-variant/30 focus-within:border-secondary rounded-xl bg-surface-container-lowest overflow-hidden transition-all glow-input">
                  <input
                    type="email"
                    required
                    placeholder="dev@nexus.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-transparent border-none outline-none ring-0 text-on-surface p-4 font-mono text-sm placeholder:text-outline/40 focus:ring-0"
                  />
                </div>
              </div>

              {/* Payload (Message) */}
              <div className="space-y-2">
                <label className="font-mono text-[11px] font-bold text-primary tracking-wider uppercase block">
                  Payload (Message)
                </label>
                <div className="relative border border-outline-variant/30 focus-within:border-secondary rounded-xl bg-surface-container-lowest overflow-hidden transition-all glow-input">
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe the technical requirements..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-transparent border-none outline-none ring-0 text-on-surface p-4 font-mono text-sm placeholder:text-outline/40 focus:ring-0 resize-none"
                  />
                </div>
              </div>

              {/* Image Upload/Attachment Field */}
              <div className="space-y-2">
                <label className="font-mono text-[11px] font-bold text-primary tracking-wider uppercase block">
                  Attachment (Optional Screenshot / Wireframe)
                </label>
                
                {!attachedImage ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById("image-upload-input")?.click()}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                      isDragging
                        ? "border-secondary bg-secondary/5 shadow-[0_0_15px_rgba(76,215,246,0.15)]"
                        : "border-outline-variant/40 bg-surface-container-lowest/50 hover:border-primary/50 hover:bg-surface-container-lowest"
                    }`}
                  >
                    <input
                      id="image-upload-input"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant border border-outline-variant/20">
                        <UploadCloud size={20} className={isDragging ? "text-secondary" : "text-outline"} />
                      </div>
                      <p className="font-sans text-sm font-semibold text-on-surface">
                        {isDragging ? "Drop your image here" : "Drag & drop an image, or click to browse"}
                      </p>
                      <p className="font-mono text-[10px] text-on-surface-variant">
                        Supports PNG, JPG, GIF up to 5MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="relative border border-outline-variant/30 rounded-xl bg-surface-container-lowest overflow-hidden p-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-16 rounded-lg overflow-hidden border border-outline-variant/20 flex-shrink-0 bg-background">
                        <img
                          src={attachedImage}
                          alt="Attachment preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-sans text-sm font-bold text-on-surface truncate">
                          Attachment Loaded
                        </p>
                        <p className="font-mono text-[10px] text-green-400">
                          Ready for transmission
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="p-2 rounded-lg bg-surface-container-high/60 hover:bg-red-500/20 text-on-surface-variant hover:text-red-400 transition-colors cursor-pointer border border-outline-variant/10"
                      title="Remove attachment"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>

              {/* Execute Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={`w-full font-sans font-bold text-sm md:text-base py-4 rounded-xl flex items-center justify-center gap-3 transition-all cursor-pointer border border-primary/20 ${
                  isSuccess
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "gradient-btn text-on-primary-container"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Transmitting...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 size={18} />
                    <span>Transmission Received</span>
                  </>
                ) : (
                  <>
                    <span>Execute Transmission</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Cinematic Satellite Map Section */}
      <motion.section
        variants={itemVariants}
        className="w-full h-80 rounded-2xl overflow-hidden border border-outline-variant/30 glass-card relative group shadow-2xl"
      >
        <div className="absolute inset-0 grayscale contrast-[1.15] opacity-40">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyR0t--CpAuy9dCamkEAB99AjbvhOQljz_Yzj93TQN69ECqEmbzljormya3PLkWQs8lwrMNR-BfiwPpqKgKmdW9J1VeBhJzM7W6F-TCCz-7IV20q4d5AjkF9npNuARuohnJf_AQ0FoUQImRlyG17BITeSvY3wrRPDiMq1NkW3FpgB6qR8WRVLGBTGGZ7InjNcT-edv77XbFhvO1YlPggMa0hLtn6BTnWnL4Zb9-drVFYERqSX9ut2NQg"
            alt="Cinematic satellite hub mapping"
            className="w-full h-full object-cover transition-transform duration-[12s] group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

        {/* Absolute floating HQ label */}
        <div className="absolute bottom-6 left-6">
          <div className="glass-surface px-5 py-3 rounded-xl border border-secondary/30 shadow-2xl">
            <p className="font-mono text-[10px] font-extrabold text-secondary tracking-widest uppercase mb-0.5">
              Current HQ
            </p>
            <p className="font-sans text-sm md:text-base font-semibold text-on-surface">
              Remote | Global Transmission
            </p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
