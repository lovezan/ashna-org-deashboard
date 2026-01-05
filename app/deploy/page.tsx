/**
 * Deploy Agent page - Form to configure and deploy new AI agents
 * Route: /deploy
 */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Rocket, Bot, Sparkles } from "lucide-react";
import { addAgent } from "@/lib/localStorage";
import { Agent } from "@/data/mockData";

export default function DeployPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "tutor" as Agent["type"],
    instructions: "",
    image: "" as string | undefined,
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file type
      const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml'];
      if (!validTypes.includes(file.type)) {
        alert("Please upload a valid image file (PNG, JPG, WEBP, or SVG)");
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData({ ...formData, image: result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove uploaded image
  const handleRemoveImage = () => {
    setImagePreview(null);
    setFormData({ ...formData, image: undefined });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description || !formData.type) {
      alert("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    try {
      addAgent({
        name: formData.name,
        description: formData.description,
        type: formData.type,
        image: formData.image || undefined,
      });
      
      alert("Agent deployed successfully!");
      router.push("/agents");
    } catch (error) {
      alert("Failed to deploy agent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-3">
          <Rocket className="w-6 h-6 text-primary" />
          Deploy Agent
        </h1>
        <p className="text-muted-foreground">
          Configure and deploy a new AI agent for your institution.
        </p>
      </div>

      {/* Agent Configuration Form */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Bot className="w-5 h-5 text-muted-foreground" />
            Agent Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Agent Name Input */}
            <div className="space-y-2">
              <Label htmlFor="name">Agent Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Math Tutor Pro"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            {/* Description Textarea */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe what this agent does..."
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
              />
            </div>

            {/* Agent Type Selector */}
            <div className="space-y-2">
              <Label htmlFor="type">Agent Type *</Label>
              <Select
                value={formData.type}
                onValueChange={(value: Agent["type"]) =>
                  setFormData({ ...formData, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agent type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tutor">Tutor</SelectItem>
                  <SelectItem value="assistant">Assistant</SelectItem>
                  <SelectItem value="grader">Grader</SelectItem>
                  <SelectItem value="counselor">Counselor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Agent Image Upload */}
            <div className="space-y-2">
              <Label htmlFor="image">Agent Image (Optional)</Label>
              <div className="space-y-3">
                <Input
                  id="image"
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                  onChange={handleImageUpload}
                  className="cursor-pointer"
                />
                <p className="text-xs text-muted-foreground">
                  Upload a custom image for this agent (PNG, JPG, WEBP, or SVG). Max 5MB. Default: Ashna AI logo
                </p>
                {imagePreview && (
                  <div className="relative inline-block">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-24 h-24 object-contain rounded-lg border border-border"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                      onClick={handleRemoveImage}
                    >
                      ×
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* System Instructions - Defines agent behavior */}
            <div className="space-y-2">
              <Label htmlFor="instructions">System Instructions (Optional)</Label>
              <Textarea
                id="instructions"
                placeholder="Provide specific instructions for how this agent should behave..."
                rows={5}
                value={formData.instructions}
                onChange={(e) =>
                  setFormData({ ...formData, instructions: e.target.value })
                }
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex gap-3">
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                <Sparkles className="w-4 h-4 mr-2" />
                {isSubmitting ? "Deploying..." : "Deploy Agent"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setFormData({
                    name: "",
                    description: "",
                    type: "tutor",
                    instructions: "",
                    image: undefined,
                  });
                  setImagePreview(null);
                }}
              >
                Clear
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

