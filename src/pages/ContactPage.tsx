
import { useState } from 'react';
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, User } from "lucide-react"; 
import { toast } from "@/components/ui/sonner";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    furniture: 'sofa'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send the form data to a server
    console.log('Form submitted:', formData);
    toast.success("Thank you for your message! We'll get back to you soon.");
    setFormData({
      name: '',
      email: '',
      message: '',
      furniture: 'sofa'
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h1 className="font-serif text-4xl font-medium mb-6">Get In Touch</h1>
              <p className="text-muted-foreground mb-8">
                Looking for custom-built furniture that perfectly matches your vision? 
                Contact us to discuss your requirements, and let us bring your dream pieces to life.
              </p>

              <div className="bg-secondary/20 rounded-lg p-6 mb-8">
                <h2 className="font-serif text-2xl font-medium mb-4">Our Workshop</h2>
                <div className="space-y-4">
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-muted-foreground">123 Craftsmanship Lane</p>
                    <p className="text-muted-foreground">Furniture District</p>
                    <p className="text-muted-foreground">Design City, DC 12345</p>
                  </div>
                  <div>
                    <p className="font-medium">Hours</p>
                    <p className="text-muted-foreground">Monday - Friday: 9am - 6pm</p>
                    <p className="text-muted-foreground">Saturday: By appointment</p>
                    <p className="text-muted-foreground">Sunday: Closed</p>
                  </div>
                  <div>
                    <p className="font-medium">Contact</p>
                    <p className="text-muted-foreground">Phone: (555) 123-4567</p>
                    <p className="text-muted-foreground">Email: info@comfycouch.com</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden h-[300px]">
                <img 
                  src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80" 
                  alt="Workshop" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card rounded-lg p-6 border">
              <h2 className="font-serif text-2xl font-medium mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange} 
                      placeholder="John Doe" 
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input 
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange} 
                      placeholder="john.doe@example.com" 
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="furniture">Interested In</Label>
                  <select 
                    id="furniture" 
                    name="furniture"
                    value={formData.furniture}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                  >
                    <option value="sofa">Custom Sofa</option>
                    <option value="bed">Custom Bed</option>
                    <option value="chair">Custom Chair</option>
                    <option value="table">Custom Table</option>
                    <option value="other">Other Furniture</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Your Message</Label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Textarea 
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange} 
                      placeholder="Tell us about your furniture requirements..."
                      className="pl-10 pt-2 min-h-[150px]"
                      required
                    />
                  </div>
                </div>
                
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
