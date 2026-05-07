import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Heart, Share2, Phone, MessageCircle, MapPin, ChevronRight, User, Star } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { Badge } from "../components/Badge";
import { PropertyCard } from "../components/PropertyCard";
import { useState, useEffect, useRef } from "react";
import { useProperties } from "../context/PropertyContext";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "../context/LanguageContext";
import { useChat } from "../context/ChatContext";

declare const ymaps: any;

interface PropertyDetailScreenProps {
  property: any;
  onNavigate: (screen: string, data?: any) => void;
  onBack: () => void;
}

export function PropertyDetailScreen({ property, onNavigate, onBack }: PropertyDetailScreenProps) {
  const { favorites, toggleFavorite, properties } = useProperties();
  const { isAuthenticated } = useAuth();
  const { startConversation } = useChat();
  const { t } = useTranslation();
  const [currentImage, setCurrentImage] = useState(0);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (property?.lat && property?.lng && mapContainerRef.current) {
      ymaps.ready(() => {
        try {
          const map = new ymaps.Map(mapContainerRef.current, {
            center: [property.lat, property.lng],
            zoom: 15,
            controls: [],
          });
          map.geoObjects.add(new ymaps.Placemark([property.lat, property.lng]));
          // Custom dark theme for map if possible, or just clean style
        } catch (e) {
          console.error("Map loading error", e);
        }
      });
    }
  }, [property]);

  if (!property) return null;

  const images = property.images && property.images.length > 0 ? property.images : [property.image];
  const isFavorite = favorites.includes(property.id);

  const similarListings = properties
    .filter(p => p.id !== property.id && p.status === "approved" && (p.district === property.district || p.type === property.type))
    .slice(0, 4);

  return (
    <div className="h-full overflow-y-auto bg-background pb-40">
      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto lg:flex lg:gap-8 lg:px-8 lg:pt-8">
        
        {/* Left Column: Gallery (Desktop) or Gallery Container (Mobile) */}
        <div className="lg:w-3/5 xl:w-2/3 space-y-6">
          <div className="relative h-[45vh] lg:h-[60vh] w-full overflow-hidden lg:rounded-[2rem] shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={images[currentImage]}
                alt="Property"
                className="h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/40" />

            <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-6">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onBack}
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-black/20 backdrop-blur-xl border border-black/10 dark:border-white/10 text-foreground"
              >
                <ArrowLeft className="h-6 w-6" />
              </motion.button>
              <div className="flex gap-3 lg:hidden"> {/* Share/Favorite buttons only visible here on mobile */}
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 flex items-center justify-center rounded-2xl bg-black/20 backdrop-blur-xl border border-black/10 dark:border-white/10 text-foreground"
                >
                  <Share2 className="h-5 w-5" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    if (!isAuthenticated) {
                      onNavigate("login", { ...property, action: "toggleFavorite" });
                      return;
                    }
                    toggleFavorite(property.id);
                  }}
                  className={`w-12 h-12 flex items-center justify-center rounded-2xl backdrop-blur-xl border border-black/10 dark:border-white/10 transition-colors ${
                    isFavorite ? "bg-red-500 text-foreground border-red-500/50" : "bg-black/20 text-foreground"
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
                </motion.button>
              </div>
            </div>

            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-1.5 px-6">
              {images.map((_: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === currentImage ? "w-8 bg-cyan-400" : "w-1.5 bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Description & Similar (Below Gallery) */}
          <div className="hidden lg:block space-y-8">
            <section className="space-y-4">
              <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em]">{t("detail.description")}</h3>
              <p className="text-muted-foreground leading-relaxed text-base">
                {property.description || "Toshkent shahrining markazida joyhazgan ushbu ko'chmas mulk barcha qulayliklarga ega. Zamonaviy dizayn va sifatli qurilish materiallari ishlatilgan. Atrofida maktab, bog'cha va savdo majmualari mavjud."}
              </p>
            </section>

            {property.lat && property.lng && (
              <section className="space-y-4">
                <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em]">{t("detail.map")}</h3>
                <div className="h-64 overflow-hidden rounded-[2rem] border border-black/5 dark:border-white/5 bg-card ring-1 ring-cyan-500/10">
                  <div ref={mapContainerRef} className="h-full w-full opacity-90 shadow-inner" />
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Right Column: Info & Actions (Sticky on Desktop) */}
        <div className="px-6 -mt-8 lg:mt-0 relative z-10 lg:w-2/5 xl:w-1/3 space-y-8">
          <div className="lg:sticky lg:top-8 space-y-8">
            {/* Info Header Card */}
            <GlassCard className="p-6 border-black/5 dark:border-white/5 shadow-2xl lg:rounded-[2rem]">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {property.isTop && <Badge variant="premium">{t("add.topTitle")}</Badge>}
                    <Badge variant="secondary" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                      {property.type === "sale" ? t("add.sale") : t("add.rent")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="hidden lg:flex w-10 h-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-foreground hover:bg-white/10 transition-all">
                      <Share2 className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => {
                        if (!isAuthenticated) {
                          onNavigate("login", { ...property, action: "toggleFavorite" });
                          return;
                        }
                        toggleFavorite(property.id);
                      }}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl border transition-all ${
                        isFavorite ? "bg-red-500 text-foreground border-red-500/50" : "bg-white/5 text-foreground border-white/10 hover:bg-white/10"
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
                    </button>
                    <div className="flex items-center gap-1 text-yellow-400 ml-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-bold">4.9</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {property.title && <h2 className="text-lg font-bold text-slate-300">{property.title}</h2>}
                  <h1 className="text-4xl lg:text-5xl font-black text-foreground tracking-tighter leading-none">
                    {property.price}
                  </h1>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-4 w-4 text-cyan-500" />
                    <p className="text-sm font-medium">{property.region}, {property.district}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/5 dark:border-white/5">
                  <div className="text-center">
                    <p className="text-foreground font-black text-lg">{property.rooms}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black">{t("common.rooms")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-foreground font-black text-lg">{property.size}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black">m²</p>
                  </div>
                  <div className="text-center">
                    <p className="text-foreground font-black text-lg">VIP</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black">Status</p>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Amenities Section */}
            {(property.amenities && property.amenities.length > 0) && (
              <section className="space-y-4">
                <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em]">{t("detail.amenities") || "Qulayliklar"}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "wifi", label: "WiFi", icon: "🌐" },
                    { id: "cctv", label: "Kamera", icon: "📹" },
                    { id: "gas", label: "Gaz", icon: "🔥" },
                    { id: "water", label: "Suv", icon: "💧" },
                    { id: "electricity", label: "Svet", icon: "⚡" },
                    { id: "heating", label: "Isitish", icon: "🌡️" },
                    { id: "parking", label: "Turargoh", icon: "🅿️" },
                    { id: "furniture", label: "Mebel", icon: "🛋️" },
                    { id: "tv", label: "TV", icon: "📺" },
                    { id: "ac", label: "Konditsioner", icon: "❄️" },
                  ].filter(a => property.amenities.includes(a.id)).map((amenity) => (
                    <div 
                      key={amenity.id}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 transition-all hover:border-cyan-500/30"
                    >
                      <span className="text-xl">{amenity.icon}</span>
                      <span className="text-xs font-bold text-foreground/80 uppercase tracking-wider">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Seller Profile */}
            <section className="space-y-4">
              <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em]">
                {t("detail.seller")}
              </h3>
              <div className="flex items-center justify-between p-4 rounded-[1.5rem] bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5">
                    <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                      <User className="w-5 h-5 text-foreground" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{property.sellerName || "Premium Broker"}</h4>
                    <p className="text-[10px] text-cyan-400 font-bold">@{property.sellerTelegram || "username"}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </div>
            </section>

            {/* Mobile-only section (moved here from bottom on mobile) */}
            <div className="lg:hidden space-y-8">
              <section className="space-y-4">
                <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em]">{t("detail.description")}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {property.description}
                </p>
              </section>

              {property.lat && property.lng && (
                <section className="space-y-4">
                  <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em]">{t("detail.map")}</h3>
                  <div className="h-48 overflow-hidden rounded-3xl border border-black/5 dark:border-white/5 bg-card ring-1 ring-cyan-500/10">
                    <div ref={mapContainerRef} className="h-full w-full opacity-90 shadow-inner" />
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Similar Listings (Responsive) */}
      {similarListings.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8 mt-16 pb-20 space-y-8">
          <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.2em]">{t("detail.similar")}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {similarListings.map((listing) => (
              <PropertyCard
                key={listing.id}
                {...listing}
                isFavorite={favorites.includes(listing.id)}
                onToggleFavorite={toggleFavorite}
                onClick={() => onNavigate("detail", listing)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Modern Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-black/5 dark:border-white/5 bg-background/90 backdrop-blur-2xl p-6 z-50">
        <div className="mx-auto flex max-w-7xl gap-4">
          <motion.a 
            whileTap={{ scale: 0.95 }}
            href={`tel:${property.sellerPhone || ""}`}
            className="flex-1 h-14 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-center gap-3 text-foreground font-bold transition-all hover:bg-white/10"
          >
            <Phone className="h-5 w-5 text-cyan-400" />
            <span className="hidden sm:inline">{t("detail.call")}</span>
          </motion.a>

          {property.sellerTelegram && (
            <motion.a
              whileTap={{ scale: 0.95 }}
              href={`https://t.me/${property.sellerTelegram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-14 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-center gap-3 text-foreground font-bold transition-all hover:bg-white/10"
            >
              <div className="w-5 h-5 flex items-center justify-center bg-cyan-500 rounded-lg text-slate-950 font-black text-[10px]">T</div>
              <span className="hidden sm:inline">Telegram</span>
            </motion.a>
          )}

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              startConversation({
                id: property.userId || "u-new",
                name: property.sellerName || "Sotuvchi",
                photoURL: `https://i.pravatar.cc/150?u=${property.userId || "u-new"}`
              });
              onNavigate("chat");
            }}
            className="flex-[1.5] h-14 rounded-2xl bg-white text-slate-950 flex items-center justify-center gap-3 font-black uppercase tracking-widest shadow-xl shadow-white/5"
          >
            <MessageCircle className="h-5 w-5" />
            <span>{t("nav.chat")}</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
