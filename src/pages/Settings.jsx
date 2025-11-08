import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Save, Settings as SettingsIcon } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const queryClient = useQueryClient();
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const { data: settings, isLoading } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: async () => {
      const allSettings = await base44.entities.SiteSettings.list();
      return allSettings[0] || null;
    }
  });

  const [formData, setFormData] = useState({
    logo_url: settings?.logo_url || "",
    logo_width: settings?.logo_width || 40,
    logo_height: settings?.logo_height || 40,
    company_name: settings?.company_name || "BirajTech",
    tagline: settings?.tagline || "AI-Powered Solutions",
    hero_title: settings?.hero_title || "Transform Your Business With AI Innovation",
    hero_subtitle: settings?.hero_subtitle || "BirajTech delivers cutting-edge artificial intelligence solutions that drive growth, automate processes, and unlock new possibilities for your business.",
    contact_email: settings?.contact_email || "contact@birajtech.com",
    contact_phone: settings?.contact_phone || "+1 (555) 123-4567",
    contact_location: settings?.contact_location || "San Francisco, CA"
  });

  React.useEffect(() => {
    if (settings) {
      setFormData({
        logo_url: settings.logo_url || "",
        logo_width: settings.logo_width || 40,
        logo_height: settings.logo_height || 40,
        company_name: settings.company_name || "BirajTech",
        tagline: settings.tagline || "AI-Powered Solutions",
        hero_title: settings.hero_title || "Transform Your Business With AI Innovation",
        hero_subtitle: settings.hero_subtitle || "BirajTech delivers cutting-edge artificial intelligence solutions",
        contact_email: settings.contact_email || "contact@birajtech.com",
        contact_phone: settings.contact_phone || "+1 (555) 123-4567",
        contact_location: settings.contact_location || "San Francisco, CA"
      });
    }
  }, [settings]);

  const saveMutation = useMutation({
    mutationFn: async (data) => {
      if (settings?.id) {
        return await base44.entities.SiteSettings.update(settings.id, data);
      } else {
        return await base44.entities.SiteSettings.create(data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['siteSettings']);
      toast.success("Settings saved successfully!");
    },
    onError: () => {
      toast.error("Failed to save settings");
    }
  });

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setFormData({ ...formData, logo_url: file_url });
      toast.success("Logo uploaded successfully!");
    } catch (error) {
      toast.error("Failed to upload logo");
    }
    setUploadingLogo(false);
  };

  const handleSave = () => {
    saveMutation.mutate(formData);
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center">
            <SettingsIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Site Settings</h1>
            <p className="text-slate-600">Customize your website appearance and content</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Logo Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Logo & Branding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Company Logo</Label>
                <div className="mt-2 flex items-center gap-4">
                  {formData.logo_url && (
                    <img 
                      src={formData.logo_url} 
                      alt="Logo preview"
                      style={{ 
                        width: `${formData.logo_width}px`, 
                        height: `${formData.logo_height}px`,
                        objectFit: 'contain'
                      }}
                      className="border rounded-lg p-2"
                    />
                  )}
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      id="logo-upload"
                    />
                    <label htmlFor="logo-upload">
                      <Button asChild disabled={uploadingLogo}>
                        <span className="cursor-pointer">
                          <Upload className="w-4 h-4 mr-2" />
                          {uploadingLogo ? "Uploading..." : "Upload Logo"}
                        </span>
                      </Button>
                    </label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="logo_width">Logo Width (px)</Label>
                  <Input
                    id="logo_width"
                    type="number"
                    value={formData.logo_width}
                    onChange={(e) => handleChange("logo_width", parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="logo_height">Logo Height (px)</Label>
                  <Input
                    id="logo_height"
                    type="number"
                    value={formData.logo_height}
                    onChange={(e) => handleChange("logo_height", parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="company_name">Company Name</Label>
                <Input
                  id="company_name"
                  value={formData.company_name}
                  onChange={(e) => handleChange("company_name", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  value={formData.tagline}
                  onChange={(e) => handleChange("tagline", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Homepage Content */}
          <Card>
            <CardHeader>
              <CardTitle>Homepage Content</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="hero_title">Hero Title</Label>
                <Input
                  id="hero_title"
                  value={formData.hero_title}
                  onChange={(e) => handleChange("hero_title", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="hero_subtitle">Hero Subtitle</Label>
                <Textarea
                  id="hero_subtitle"
                  rows={3}
                  value={formData.hero_subtitle}
                  onChange={(e) => handleChange("hero_subtitle", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="contact_email">Email</Label>
                <Input
                  id="contact_email"
                  type="email"
                  value={formData.contact_email}
                  onChange={(e) => handleChange("contact_email", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="contact_phone">Phone</Label>
                <Input
                  id="contact_phone"
                  value={formData.contact_phone}
                  onChange={(e) => handleChange("contact_phone", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="contact_location">Location</Label>
                <Input
                  id="contact_location"
                  value={formData.contact_location}
                  onChange={(e) => handleChange("contact_location", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            disabled={saveMutation.isPending}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-6 text-lg"
          >
            <Save className="w-5 h-5 mr-2" />
            {saveMutation.isPending ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </div>
    </div>
  );
}