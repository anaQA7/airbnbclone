import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Settings, Zap, Shield, BarChart3, Wifi } from "lucide-react";

interface XYZFeatureProps {
  title?: string;
  description?: string;
  isEnabled?: boolean;
  onToggle?: (enabled: boolean) => void;
}

export default function XYZFeature({
  title = "XYZ Premium Feature",
  description = "Advanced functionality to enhance your experience",
  isEnabled = false,
  onToggle,
}: XYZFeatureProps) {
  const [enabled, setEnabled] = useState(isEnabled);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState("");

  const handleToggle = async (checked: boolean) => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setEnabled(checked);
    setLoading(false);
    onToggle?.(checked);
  };

  const features = [
    {
      icon: BarChart3,
      name: "Smart Analytics",
      description: "Advanced data insights",
    },
    {
      icon: Shield,
      name: "Enhanced Security",
      description: "Premium protection",
    },
    { icon: Wifi, name: "Real-time Sync", description: "Instant updates" },
    {
      icon: Zap,
      name: "Performance Boost",
      description: "2x faster processing",
    },
  ];

  return (
    <div className="bg-white p-6 min-h-screen">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Settings className="h-6 w-6 text-primary" />
              <div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={enabled ? "default" : "secondary"}>
                {enabled ? "Active" : "Inactive"}
              </Badge>
              <Switch
                checked={enabled}
                onCheckedChange={handleToggle}
                disabled={loading}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {enabled && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  API Configuration
                </label>
                <Input
                  placeholder="Enter your API key..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  type="password"
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">
                  Premium Capabilities
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg border bg-muted/50"
                      >
                        <Icon className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <h4 className="font-medium">{feature.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">Save Configuration</Button>
                <Button variant="outline">Test Connection</Button>
              </div>
            </div>
          )}

          {!enabled && (
            <div className="text-center py-8">
              <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Enable XYZ Feature</h3>
              <p className="text-muted-foreground mb-4">
                Unlock advanced capabilities and premium functionality
              </p>
              <Button onClick={() => handleToggle(true)} disabled={loading}>
                {loading ? "Enabling..." : "Enable Feature"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
