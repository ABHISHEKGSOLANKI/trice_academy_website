import { Mail, Globe, Youtube, Send, MessageCircle, Instagram, Facebook, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <div className="bg-gray-800 text-white py-6" >
        <div className="text-center">
        <p>Follow us on:</p>
        <div className="flex justify-center gap-4 mt-2 py-4">
                    <li className="flex items-center gap-3">
                        
                        <a
                            href="mailto:tricex.org@zohomail.in"
                            className="text-blue-400 hover:underline"
                        >
                            <Mail className="text-green-500" size={40} />
                        </a>
                    </li>

                    <li className="flex items-center gap-3">
                        
                        <a
                            href="https://www.youtube.com/@tricex_org"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            <Youtube className="text-green-500" size={40} />
                        </a>
                    </li>

                    <li className="flex items-center gap-3">
                        
                        <a
                            href="https://t.me/tricex_org"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            <Send className="text-green-500" size={40} />
                        </a>
                    </li>

                    <li className="flex items-center gap-3">
                        
                        <a
                            href="https://t.me/tricex_org"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            <MessageCircle className="text-green-500" size={40} />
                        </a>
                    </li>

                    <li className="flex items-center gap-3">
                        
                        <a
                            href="https://www.instagram.com/j/AbYVpxk5xqUBmPHr/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            <Instagram className="text-green-500" size={40} />
                        </a>
                    </li>

                    <li className="flex items-center gap-3">
                        
                        <a
                            href="https://www.facebook.com/tricex.org"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            <Facebook className="text-green-500" size={40} />
                        </a>
                    </li>
                    
                    <li className="flex items-center gap-3">
                        
                        <a
                            href="https://maps.app.goo.gl/76ZmKQs3urHVKFFn6"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:underline"
                        >
                            <MapPin className="text-green-500" size={40} />
                        </a>
                    </li>
        </div>
      </div>
      <div className="mt-5 flex grid-cols-2 gap-4 justify-center">
      <div className="max-w-7xl mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Trice Academy. All rights reserved.</p>
        <p>Designed and Developed by Trice Academy Team.</p>
      </div>
      <div className="max-w-7xl mx-auto text-center">
        <p>Address: #376, 3rd floor, 15th main, MC Layout</p>
        <p>Vijaynagar, Bengaluru, Karnataka, India.</p>
        <p>Pin: 560040</p>
      </div>

    </div>
    </div>
  );
}