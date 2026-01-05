/**
 * Help & Support page - Resources and assistance for users
 * Route: /help
 */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpCircle, Book, MessageCircle, ExternalLink } from "lucide-react";

export default function HelpPage() {
  // Help resources configuration
  const resources = [
    {
      title: "Documentation",
      description: "Learn how to configure and manage AI agents",
      icon: Book,
      action: "View Docs",
    },
    {
      title: "Support",
      description: "Get help from our support team",
      icon: MessageCircle,
      action: "Contact Us",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-primary" />
          Help & Support
        </h1>
        <p className="text-muted-foreground">
          Find resources and get assistance.
        </p>
      </div>

      {/* Help Resources Cards */}
      <div className="grid gap-4">
        {resources.map((resource) => {
          const Icon = resource.icon;
          return (
            <Card key={resource.title} className="border-border/50 shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-accent">
                      <Icon className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {resource.description}
                      </p>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm">
                    {resource.action}
                    <ExternalLink className="w-3 h-3 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* FAQ Section */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* FAQ Item 1 */}
          <div className="space-y-2">
            <h4 className="font-medium">How do I deploy a new agent?</h4>
            <p className="text-sm text-muted-foreground">
              Navigate to the Deploy Agent page and fill out the configuration
              form with your agent&apos;s details and instructions.
            </p>
          </div>
          {/* FAQ Item 2 */}
          <div className="space-y-2">
            <h4 className="font-medium">Can I customize agent responses?</h4>
            <p className="text-sm text-muted-foreground">
              Yes, you can provide system instructions that define how your
              agent should behave and respond to users.
            </p>
          </div>
          {/* FAQ Item 3 */}
          <div className="space-y-2">
            <h4 className="font-medium">How do I add new users?</h4>
            <p className="text-sm text-muted-foreground">
              Go to the Users page and click &quot;Add User&quot; to invite new members
              to your institution.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

