import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Eye, EyeOff, Instagram, Twitter, Linkedin, Facebook, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

interface SocialCredential {
  platform: string;
  accessToken: string;
  accountId: string;
  accountName: string;
}

interface SocialAuthProps {
  userId: string;
  onCredentialsStored: (credentials: SocialCredential[]) => void;
}

export function SocialAuth({ userId, onCredentialsStored }: SocialAuthProps) {
  const [credentials, setCredentials] = useState<Partial<SocialCredential>[]>([
    { platform: 'instagram' },
    { platform: 'twitter' },
    { platform: 'linkedin' },
    { platform: 'facebook' }
  ]);
  const [showTokens, setShowTokens] = useState<{[key: string]: boolean}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const platformIcons = {
    instagram: Instagram,
    twitter: Twitter,
    linkedin: Linkedin,
    facebook: Facebook
  };

  const platformNames = {
    instagram: 'Instagram',
    twitter: 'X (Twitter)',
    linkedin: 'LinkedIn',
    facebook: 'Facebook'
  };

  const updateCredential = (index: number, field: keyof SocialCredential, value: string) => {
    const updated = [...credentials];
    updated[index] = { ...updated[index], [field]: value };
    setCredentials(updated);
  };

  const toggleTokenVisibility = (platform: string) => {
    setShowTokens(prev => ({ ...prev, [platform]: !prev[platform] }));
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      
      // Validate and filter complete credentials
      const validCredentials = credentials.filter(cred => 
        cred.platform && cred.accessToken && cred.accountId
      ) as SocialCredential[];

      if (validCredentials.length === 0) {
        toast({
          title: "No Valid Credentials",
          description: "Please fill in at least one complete social media account.",
          variant: "destructive"
        });
        return;
      }

      const response = await apiRequest('POST', '/api/auth/credentials', {
        userId,
        credentials: validCredentials
      });

      if (response.ok) {
        const result = await response.json();
        toast({
          title: "Credentials Stored",
          description: result.message,
        });
        onCredentialsStored(result.credentials);
      } else {
        throw new Error('Failed to store credentials');
      }

    } catch (error) {
      console.error('Error storing credentials:', error);
      toast({
        title: "Error",
        description: "Failed to store social media credentials. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Shield className="h-8 w-8 text-blue-500" />
          <CardTitle className="text-2xl">Connect Social Media Accounts</CardTitle>
        </div>
        <CardDescription className="text-lg">
          Securely connect your social media accounts to enable workflow testing and automation.
          Your credentials are encrypted and stored safely.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-950/20">
          <Shield className="h-4 w-4 text-blue-500" />
          <AlertDescription className="text-blue-700 dark:text-blue-300">
            <strong>Security Promise:</strong> Your access tokens are encrypted with AES-256 encryption and never stored in plain text. 
            We only use them to post on your behalf when you test workflows. You can revoke access anytime.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="quick-setup" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="quick-setup">Quick Setup</TabsTrigger>
            <TabsTrigger value="help">How to Get Tokens</TabsTrigger>
          </TabsList>

          <TabsContent value="quick-setup" className="space-y-6">
            <div className="grid gap-6">
              {credentials.map((cred, index) => {
                const platform = cred.platform!;
                const Icon = platformIcons[platform as keyof typeof platformIcons];
                const showToken = showTokens[platform];

                return (
                  <motion.div
                    key={platform}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-6 border rounded-lg space-y-4"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-6 w-6" />
                      <h3 className="text-lg font-semibold">{platformNames[platform as keyof typeof platformNames]}</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`${platform}-token`}>Access Token</Label>
                        <div className="relative">
                          <Input
                            id={`${platform}-token`}
                            type={showToken ? "text" : "password"}
                            placeholder="Paste your access token here..."
                            value={cred.accessToken || ''}
                            onChange={(e) => updateCredential(index, 'accessToken', e.target.value)}
                            className="pr-10"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6"
                            onClick={() => toggleTokenVisibility(platform)}
                          >
                            {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`${platform}-account`}>Account ID/Username</Label>
                        <Input
                          id={`${platform}-account`}
                          placeholder="Your account ID or username"
                          value={cred.accountId || ''}
                          onChange={(e) => updateCredential(index, 'accountId', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`${platform}-name`}>Display Name (Optional)</Label>
                      <Input
                        id={`${platform}-name`}
                        placeholder="How you want this account to appear"
                        value={cred.accountName || ''}
                        onChange={(e) => updateCredential(index, 'accountName', e.target.value)}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex justify-center pt-6">
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                size="lg"
                className="px-8"
              >
                {isSubmitting ? 'Securing Credentials...' : 'Connect Accounts'}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="help" className="space-y-6">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold flex items-center space-x-2">
                  <Instagram className="h-5 w-5" />
                  <span>Instagram</span>
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg space-y-2">
                  <p><strong>1.</strong> Go to <a href="https://developers.facebook.com" target="_blank" rel="noopener" className="text-blue-500 hover:underline">Facebook Developers</a></p>
                  <p><strong>2.</strong> Create an app and add Instagram Basic Display product</p>
                  <p><strong>3.</strong> Generate a User Access Token</p>
                  <p><strong>4.</strong> Your Account ID is your Instagram User ID</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold flex items-center space-x-2">
                  <Twitter className="h-5 w-5" />
                  <span>X (Twitter)</span>
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg space-y-2">
                  <p><strong>1.</strong> Go to <a href="https://developer.twitter.com" target="_blank" rel="noopener" className="text-blue-500 hover:underline">Twitter Developer Portal</a></p>
                  <p><strong>2.</strong> Create a project and app with write permissions</p>
                  <p><strong>3.</strong> Generate OAuth 2.0 Bearer Token</p>
                  <p><strong>4.</strong> Your Account ID is your Twitter username (without @)</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold flex items-center space-x-2">
                  <Linkedin className="h-5 w-5" />
                  <span>LinkedIn</span>
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg space-y-2">
                  <p><strong>1.</strong> Go to <a href="https://developer.linkedin.com" target="_blank" rel="noopener" className="text-blue-500 hover:underline">LinkedIn Developer</a></p>
                  <p><strong>2.</strong> Create an app with w_member_social scope</p>
                  <p><strong>3.</strong> Complete OAuth flow to get access token</p>
                  <p><strong>4.</strong> Your Account ID is your LinkedIn member ID</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold flex items-center space-x-2">
                  <Facebook className="h-5 w-5" />
                  <span>Facebook</span>
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg space-y-2">
                  <p><strong>1.</strong> Go to <a href="https://developers.facebook.com" target="_blank" rel="noopener" className="text-blue-500 hover:underline">Facebook Developers</a></p>
                  <p><strong>2.</strong> Create an app and add Facebook Login product</p>
                  <p><strong>3.</strong> Generate a Page Access Token for posting</p>
                  <p><strong>4.</strong> Your Account ID is your Facebook Page ID</p>
                </div>
              </div>

              <Alert className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <AlertDescription className="text-yellow-700 dark:text-yellow-300">
                  <strong>Testing Note:</strong> For your first workflow test, we'll post a promotional message saying 
                  "I hired my first AI agent to automate this for me - try it free today!" This helps spread the word 
                  about N8n automation while testing your setup.
                </AlertDescription>
              </Alert>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}