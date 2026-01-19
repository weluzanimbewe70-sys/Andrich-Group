import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bus,
  Building2,
  Landmark,
  HardHat,
  Hotel,
  Briefcase,
  Shield,
  DollarSign,
  Lightbulb,
  Users,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronRight,
  Check,
  Truck,
  Wrench,
  Scale,
  Heart,
  Clock,
  Award,
  Star,
  Quote,
  Newspaper,
  Calendar,
  Image,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import heroBackground from "@assets/591899476_122202677168363971_9066233736444869101_n_1767953322661.jpg";
import andrichLogo from "@assets/Andrich_logo_png_1768213868528.png";
import constructionImage from "@assets/Andrich_Construction_Headline_photo_1768214071717.jpeg";
import lodgeImage from "@assets/ROYAL_ORBIT_1768812664011.jpg";
import teamImage from "@assets/team_1768813681350.jpeg";
import trucksImage from "@assets/trucks_1768814158279.jpeg";
import loadingImage from "@assets/loading_truck_1768814275416.jpeg";
import trucksBuildingImage from "@assets/trucks_1768815281348.jpeg";
import constructionBuildingImage from "@assets/Building_tom_1768815613451.jpeg";

const companies = [
  {
    id: "coach",
    name: "Andrich Coach Services",
    description: "Premium passenger transportation on the Eastern route, connecting Lusaka to Chipata and back with comfortable, modern coaches.",
    icon: Bus,
  },
  {
    id: "platinum",
    name: "Platinum Corporation Company Limited",
    description: "Trusted transportation company moving goods safely across Zambia for major clients including Food Reserve Agency and ETG.",
    icon: Truck,
  },
  {
    id: "four-brothers",
    name: "Four Brothers Company Limited",
    description: "Specialized goods transportation serving key clients like United Capital Fertilizers, Food Reserve Agency, and private orders.",
    icon: Truck,
  },
  {
    id: "freight",
    name: "Andrich Freight Company Limited",
    description: "Comprehensive freight and logistics services for corporate clients and private orders across all provinces.",
    icon: Truck,
  },
  {
    id: "construction",
    name: "Andrich Construction",
    description: "Building Zambia's infrastructure with roads, commercial buildings, and residential developments.",
    icon: HardHat,
  },
  {
    id: "royal-orbit",
    name: "Royal Orbit Chain of Lodges",
    description: "Exceptional hospitality experiences with comfortable accommodations and world-class service.",
    icon: Hotel,
  },
];

const services = [
  { icon: Bus, title: "Passenger Transport", description: "Lusaka-Chipata route services" },
  { icon: Truck, title: "Freight & Logistics", description: "Reliable cargo delivery nationwide" },
  { icon: HardHat, title: "Construction", description: "Roads, buildings, infrastructure" },
  { icon: Hotel, title: "Hospitality", description: "Lodging and accommodation" },
  { icon: Wrench, title: "Fleet Management", description: "Vehicle maintenance and operations" },
  { icon: Scale, title: "Private Orders", description: "Custom transportation solutions" },
];

const whyChooseUs = [
  { icon: Shield, title: "Reliability", description: "Consistent quality and dependable service delivery across all our operations." },
  { icon: DollarSign, title: "Affordability", description: "Competitive pricing without compromising on quality or service standards." },
  { icon: Users, title: "Professionalism", description: "Trained staff committed to excellence and customer satisfaction." },
  { icon: Lightbulb, title: "Innovation", description: "Embracing modern solutions to deliver better experiences for our customers." },
];

const clients = [
  "Food Reserve Agency",
  "United Capital Fertilizers", 
  "ETG",
];

const reviews = [
  {
    id: 1,
    name: "Joseph Mwanza",
    role: "Business Owner, Chipata",
    content: "Andrich Coach Services has been my go-to for travel between Lusaka and Chipata. Always on time and comfortable!",
    rating: 5,
  },
  {
    id: 2,
    name: "Mary Banda",
    role: "Staff Employee, FRA",
    content: "We've partnered with Andrich Freight for years. Their reliability in transporting goods across provinces is unmatched.",
    rating: 5,
  },
  {
    id: 3,
    name: "Rachit Thakkar",
    role: "Logistics Manager, UCF",
    content: "Four Brothers has consistently delivered our fertilizers on time. Professional service and well-maintained fleet.",
    rating: 5,
  },
];

const newsUpdates = [
  {
    id: 1,
    title: "Andrich Group Expands Fleet",
    date: "December 2025",
    excerpt: "We're proud to announce the addition of 10 new trucks to our freight fleet, enhancing our capacity to serve you better.",
  },
  {
    id: 2,
    title: "New Route: Enhanced Chipata Service",
    date: "November 2025",
    excerpt: "Andrich Coach Services now offers more frequent departures on the Lusaka-Chipata route for your convenience.",
  },
  {
    id: 3,
    title: "Royal Orbit Lodge Renovation Complete",
    date: "October 2025",
    excerpt: "Our flagship lodge has been renovated with modern amenities while maintaining its warm, welcoming atmosphere.",
  },
];

const galleryImages = [
  { id: 1, title: "Modern Coach Fleet", category: "Coaches", image: "coach" },
  { id: 2, title: "Freight Trucks", category: "Freight", image: "trucks" },
  { id: 3, title: "Construction Projects", category: "Construction", image: "construction" },
  { id: 4, title: "Royal Orbit Lodge", category: "Hospitality", image: "lodge" },
  { id: 5, title: "Loading Operations", category: "Freight", image: "loading" },
  { id: 6, title: "Team at Work", category: "Team", image: "team" },
];

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#companies", label: "Companies" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#news", label: "News" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted to andrichsales63@gmail.com:", formData);
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-hero/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#home" className="flex items-center gap-2" data-testid="link-home-logo">
              <img src={andrichLogo} alt="Andrich Group Logo" className="h-16 md:h-20 w-auto" />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors"
                  data-testid={`link-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
              <a href="#contact">
                <Button
                  className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold"
                  data-testid="button-contact-cta"
                >
                  Get In Touch
                </Button>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:hidden pb-4 border-t border-white/10 mt-2"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-3 text-amber-400 hover:text-amber-300 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/70 via-neutral-900/60 to-neutral-900/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm font-medium mb-6">
              17+ Years of Excellence
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
              Andrich Group
              <br />
              <span className="text-gradient">of Companies</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10" data-testid="text-hero-tagline">
              Building Zambia's future through excellence in transportation, freight, construction, and hospitality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#companies">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold px-8 py-6 text-lg"
                  data-testid="button-explore-companies"
                >
                  Explore Our Companies
                  <ChevronRight className="ml-2" size={20} />
                </Button>
              </a>
              <a href="#contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg"
                  data-testid="button-contact-hero"
                >
                  Contact Us
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10"
          >
            {[
              { value: "6+", label: "Companies" },
              { value: "17+", label: "Years Experience" },
              { value: "100+", label: "Employees" },
              { value: "10+", label: "Provinces" },
            ].map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="text-3xl md:text-4xl font-bold text-amber-400">{stat.value}</div>
                <div className="text-white/60 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-3 bg-amber-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-28 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6" data-testid="text-about-title">
                17+ Years of Excellence Across Zambia
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6" data-testid="text-about-description">
                Andrich Group of Companies is a diversified Zambian conglomerate with a portfolio spanning transportation, freight, construction, and hospitality. For over 17 years, we have been committed to driving economic growth and improving lives across the nation.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our freight companies proudly serve major clients including Food Reserve Agency, United Capital Fertilizers, and ETG, while also handling private orders. Our Andrich Coach Services connects Lusaka to Chipata on the Eastern route with comfort and reliability.
              </p>
              
              {/* Key Clients */}
              <div className="mb-8">
                <h4 className="font-semibold text-slate-900 mb-3">Our Key Clients:</h4>
                <div className="flex flex-wrap gap-3">
                  {clients.map((client, index) => (
                    <span key={index} className="px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
                      {client}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Clock, label: "17+ Years of Excellence" },
                  { icon: Award, label: "Industry Leadership" },
                  { icon: Heart, label: "Community Focused" },
                  { icon: Users, label: "100+ Team Members" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                      <item.icon className="text-amber-600" size={20} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
                <img 
                  src={constructionBuildingImage} 
                  alt="Andrich Construction Equipment" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent flex items-end justify-center pb-12">
                  <div className="text-center px-6">
                    <p className="text-white/90 text-2xl md:text-3xl font-bold tracking-tight">Building Tomorrow, Today</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-400 rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section id="companies" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2" data-testid="text-companies-title">
              Our Companies
            </h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Each company within the Andrich Group is dedicated to delivering exceptional value in its respective industry.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  className="h-full hover-lift border-slate-200 hover:border-amber-300 transition-all duration-300 group cursor-pointer"
                  data-testid={`card-company-${company.id}`}
                >
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neutral-700 to-neutral-800 flex items-center justify-center mb-5 group-hover:from-amber-500 group-hover:to-amber-600 transition-all duration-300">
                      <company.icon className="text-amber-400 group-hover:text-slate-900 transition-colors" size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{company.name}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{company.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 md:py-28 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Fleet & Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2" data-testid="text-gallery-title">
              Gallery
            </h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Take a look at our modern fleet and the quality services we provide across Zambia.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-neutral-600 to-neutral-800 cursor-pointer hover:shadow-xl transition-shadow"
                  data-testid={`gallery-image-${image.id}`}
                >
                  {image.image === "coach" ? (
                    <img src={heroBackground} alt={image.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : image.image === "trucks" ? (
                    <img src={trucksImage} alt={image.title} className="absolute inset-0 w-full h-full object-cover object-center" />
                  ) : image.image === "construction" ? (
                    <img src={constructionImage} alt={image.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : image.image === "lodge" ? (
                    <img src={lodgeImage} alt={image.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : image.image === "loading" ? (
                    <img src={loadingImage} alt={image.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : image.image === "team" ? (
                    <img src={teamImage} alt={image.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-transparent to-transparent" />
                  {!image.image && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                        <Image className="text-white/60 group-hover:text-amber-400 transition-colors" size={32} />
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-xs text-amber-400 font-medium">{image.category}</span>
                    <h4 className="text-white font-semibold mt-1">{image.title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-slate-500 text-sm">Upload your fleet and service photos to showcase here</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-28 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-white/70 mt-4 max-w-2xl mx-auto">
              Comprehensive solutions across multiple industries to serve all your business and personal needs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group"
              >
                <div
                  className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-400/30 transition-all duration-300"
                  data-testid={`service-${index}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center mb-4 group-hover:bg-amber-500/30 transition-colors">
                    <service.icon className="text-amber-400" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                  <p className="text-white/60 text-sm">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2" data-testid="text-reviews-title">
              Customer Reviews
            </h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Hear what our valued customers have to say about our services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-slate-200 hover:shadow-lg transition-shadow" data-testid={`review-${review.id}`}>
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-amber-200 mb-3" />
                    <p className="text-slate-600 leading-relaxed mb-6">{review.content}</p>
                    <div className="border-t pt-4">
                      <p className="font-semibold text-slate-900">{review.name}</p>
                      <p className="text-sm text-slate-500">{review.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-20 md:py-28 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Stay Updated</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2" data-testid="text-news-title">
              News & Updates
            </h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              Latest news and announcements from Andrich Group of Companies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {newsUpdates.map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-slate-200 hover:shadow-lg transition-shadow group cursor-pointer" data-testid={`news-${news.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 text-amber-600 text-sm mb-3">
                      <Calendar size={16} />
                      <span>{news.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{news.excerpt}</p>
                    <div className="flex items-center text-amber-600 font-medium text-sm group-hover:gap-2 transition-all">
                      Read More <ArrowRight size={16} className="ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Our Promise</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2" data-testid="text-why-us-title">
              Why Choose Andrich Group
            </h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
              We are committed to delivering excellence in everything we do.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div
                  className="p-8 rounded-2xl bg-gradient-section shadow-lg hover:shadow-xl transition-shadow border border-slate-100"
                  data-testid={`why-us-${index}`}
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-5">
                    <item.icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6" data-testid="text-contact-title">
                Contact Us
              </h2>
              <p className="text-slate-600 mb-8">
                Have questions or want to learn more about our services? We'd love to hear from you. Reach out to us using the form or contact information below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                    <Phone className="text-amber-600" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Phone</h4>
                    <p className="text-slate-600">+260 977 707960</p>
                    <p className="text-slate-600">+260 978 622454</p>
                    <p className="text-slate-600">+260 975 067640</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                    <Mail className="text-amber-600" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Email</h4>
                    <p className="text-slate-600">fourbrothers@yahoo.com</p>
                    <p className="text-slate-600">andrichsales63@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                    <MapPin className="text-amber-600" size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">Address</h4>
                    <p className="text-slate-600">Plot 873/29A, Kasupe Road</p>
                    <p className="text-slate-600">Lusaka, Zambia</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="shadow-xl border-slate-200">
                <CardContent className="p-8">
                  {formSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <Check className="text-green-600" size={32} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                      <p className="text-slate-600">Thank you for contacting us. We'll get back to you soon.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="name" className="text-slate-700 font-medium">
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="mt-2"
                          data-testid="input-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-slate-700 font-medium">
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          className="mt-2"
                          data-testid="input-phone"
                        />
                      </div>
                      <div>
                        <Label htmlFor="message" className="text-slate-700 font-medium">
                          Message
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="How can we help you?"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                          rows={4}
                          className="mt-2"
                          data-testid="input-message"
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-semibold py-6"
                        data-testid="button-submit-contact"
                      >
                        Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-hero py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src={andrichLogo} alt="Andrich Group Logo" className="h-16 w-auto" />
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {navLinks.slice(0, -1).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-amber-400 transition-colors"
                  data-testid={`link-footer-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <p className="text-white/40 text-sm" data-testid="text-copyright">
              © {new Date().getFullYear()} Andrich Group. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
