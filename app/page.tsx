import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star, Clock, MapPin, Sparkles } from "lucide-react"

const featuredDesserts = [
  {
    name: "Signature Chocolate Cake",
    description: "Rich Belgian chocolate layers with silky ganache",
    image: "/images/dessert-1.jpg",
    price: "Rs. 850",
  },
  {
    name: "Artisan Gelato",
    description: "Premium Italian gelato in unique flavors",
    image: "/images/dessert-2.jpg",
    price: "Rs. 450",
  },
  {
    name: "French Macarons",
    description: "Delicate almond meringue with luxurious fillings",
    image: "/images/dessert-3.jpg",
    price: "Rs. 350",
  },
  {
    name: "New York Cheesecake",
    description: "Creamy classic with seasonal berry topping",
    image: "/images/dessert-4.jpg",
    price: "Rs. 650",
  },
]

const testimonials = [
  {
    name: "Sarah Ahmed",
    review: "The best desserts in Faisalabad! Their chocolate cake is absolutely divine.",
    rating: 5,
  },
  {
    name: "Ali Hassan",
    review: "Amazing ambiance and even better desserts. A must-visit for anyone with a sweet tooth!",
    rating: 5,
  },
  {
    name: "Fatima Khan",
    review: "Their macarons are perfection. Will definitely come back for more!",
    rating: 5,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-dessert.jpg"
            alt="Elegant dessert presentation"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center text-white pt-20">
          <p className="text-sm sm:text-base uppercase tracking-[0.3em] text-primary mb-4 animate-fade-in">
            Welcome to
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
            Twist
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-light tracking-wide mb-2">
            The Dessert Shop
          </p>
          <p className="max-w-2xl mx-auto text-white/80 text-base sm:text-lg mt-6 mb-10 leading-relaxed text-pretty">
            Indulge in moments of pure sweetness. Handcrafted desserts made with passion and the finest ingredients in the heart of Faisalabad.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-medium hover:bg-primary/90 transition-all hover:scale-105"
            >
              Explore Our Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/923001234567?text=Hi,%20I%20would%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full text-base font-medium hover:bg-white/20 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/70 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Handcrafted Daily</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every dessert is made fresh daily with premium ingredients
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Open Late</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Satisfying your sweet cravings until midnight on weekends
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Prime Location</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Conveniently located in the heart of Madina Town
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Desserts Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Our Specialties</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
              Featured Desserts
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredDesserts.map((dessert, index) => (
              <div 
                key={index}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={dessert.image}
                    alt={dessert.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <span className="text-lg font-semibold">{dessert.price}</span>
                  </div>
                </div>
                <h3 className="font-serif text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {dessert.name}
                </h3>
                <p className="text-sm text-muted-foreground">{dessert.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 lg:py-24 bg-accent text-accent-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/cafe-interior.jpg"
                  alt="Twist cafe interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 lg:w-48 lg:h-48 bg-primary rounded-2xl hidden sm:flex items-center justify-center">
                <div className="text-center text-primary-foreground">
                  <p className="text-3xl lg:text-4xl font-serif font-bold">5+</p>
                  <p className="text-xs lg:text-sm uppercase tracking-wider">Years of Excellence</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Our Story</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
                Where Every Dessert Tells a Story
              </h2>
              <p className="text-accent-foreground/80 leading-relaxed mb-6">
                At Twist, we believe that desserts are more than just sweet treats - they are moments of joy, celebrations of life, and expressions of love. Our journey began with a simple passion: to create extraordinary desserts that bring smiles to faces.
              </p>
              <p className="text-accent-foreground/80 leading-relaxed mb-8">
                Every creation that leaves our kitchen carries the essence of craftsmanship, using only the finest ingredients sourced from around the world. From our signature chocolate cake to our artisan gelato, each dessert is a masterpiece.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-all"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">Testimonials</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
              What Our Guests Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-card border border-border rounded-2xl p-6 lg:p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-6 italic">
                  &quot;{testimonial.review}&quot;
                </p>
                <p className="font-semibold">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Ready to Satisfy Your Sweet Tooth?
          </h2>
          <p className="max-w-2xl mx-auto text-primary-foreground/90 mb-8 leading-relaxed">
            Visit us today or order online for a delightful experience. We offer dine-in, takeaway, and delivery options.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-full text-base font-medium hover:bg-white/90 transition-all"
            >
              Find Us
              <MapPin className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/923001234567?text=Hi,%20I%20would%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-base font-medium hover:bg-white/10 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
