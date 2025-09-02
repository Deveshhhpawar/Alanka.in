import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Edit } from "lucide-react";

const UserProfile = () => {
  const user = {
    name: "Devesh Pawar",
    email: "devesh@example.com",
    phone: "+91 98765 43210",
    location: "Pune, India",
    bio: "Passionate jewelry enthusiast, loves exploring timeless elegance and luxury designs.",
    avatar: "https://i.pravatar.cc/200?img=32", // placeholder avatar
  };

  return (
    <motion.div
      className="min-h-screen bg-background flex items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Card className="max-w-2xl w-full shadow-lg rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-secondary p-8 text-center text-white">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-28 h-28 mx-auto rounded-full border-4 border-white shadow-md"
          />
          <h2 className="text-2xl font-heading mt-4">{user.name}</h2>
          <p className="text-sm opacity-90">{user.bio}</p>
        </div>

        <CardContent className="p-6 space-y-4">
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5 text-primary" />
            <span className="text-secondary">{user.email}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Phone className="w-5 h-5 text-primary" />
            <span className="text-secondary">{user.phone}</span>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-secondary">{user.location}</span>
          </div>
          <div className="pt-4">
            <Button variant="luxury" className="w-full flex items-center justify-center gap-2">
              <Edit className="w-4 h-4" /> Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default UserProfile;
