// Maps icon names used in JSON content to lucide-react components.
// To use a new icon from JSON, import it here and add it to the map.
import {
  Accessibility, ArrowLeft, ArrowRight, BookOpen, Calendar, Camera, Car, Church, CircleCheck, CircleX,
  Clock, CloudSun, Compass, Earth, Eye, Facebook, FileSpreadsheet, Flame, Gift, Globe, HeartHandshake, Hotel, Instagram,
  Landmark, Languages, LayoutDashboard, ListChecks, Mail, Map, MapPin, Menu, Mountain, Music2, Newspaper, Phone, Plane,
  Route, Search, ShieldCheck, Siren, Sparkles, Ticket, Timer, TramFront, Twitter, Users, UtensilsCrossed, X, Youtube,
} from "lucide-react";

const ICONS = {
  Accessibility, ArrowLeft, ArrowRight, BookOpen, Calendar, Camera, Car, Church, CircleCheck, CircleX,
  Clock, CloudSun, Compass, Earth, Eye, Facebook, FileSpreadsheet, Flame, Gift, Globe, HeartHandshake, Hotel, Instagram,
  Landmark, Languages, LayoutDashboard, ListChecks, Mail, Map, MapPin, Menu, Mountain, Music2, Newspaper, Phone, Plane,
  Route, Search, ShieldCheck, Siren, Sparkles, Ticket, Timer, TramFront, Twitter, Users, UtensilsCrossed, X, Youtube,
};

export default function Icon({ name, ...props }) {
  const Component = ICONS[name] ?? Sparkles;
  return <Component aria-hidden="true" {...props} />;
}
