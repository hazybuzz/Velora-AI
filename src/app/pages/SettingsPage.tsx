import { User, CreditCard, Key, Bell, Shield, LogOut } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import { useLanguage } from "../contexts/LanguageContext";

export function SettingsPage() {
  const { language, t } = useLanguage();

  const handleSave = () => {
    toast.success(t("settings.toast.saved"));
  };

  const handleCopyApiKey = () => {
    toast.success(t("settings.toast.copied"));
  };

  const userName = language === "zh" ? "李明" : "John Doe";
  const userEmail = language === "zh" ? "liming@example.com" : "john@example.com";
  const userCompany = language === "zh" ? "创新科技有限公司" : "Innovative Tech Co.";
  const userPosition = language === "zh" ? "营销总监" : "Marketing Director";

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="mb-2 text-xl sm:text-2xl">{t("settings.title")}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          {t("settings.description")}
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="border-border/40">
            <CardHeader>
              <div className="flex items-center gap-2">
                <User className="size-5 text-purple-400" />
                <CardTitle>{t("settings.profile.title")}</CardTitle>
              </div>
              <CardDescription>
                {t("settings.profile.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>{t("settings.profile.name")}</Label>
                  <Input defaultValue={userName} />
                </div>
                <div className="space-y-2">
                  <Label>{t("settings.profile.email")}</Label>
                  <Input type="email" defaultValue={userEmail} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>{t("settings.profile.company")}</Label>
                <Input defaultValue={userCompany} />
              </div>
              <div className="space-y-2">
                <Label>{t("settings.profile.position")}</Label>
                <Input defaultValue={userPosition} />
              </div>
              <Button onClick={handleSave}>{t("settings.profile.save")}</Button>
            </CardContent>
          </Card>

          <Card className="border-border/40">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Key className="size-5 text-purple-400" />
                <CardTitle>{t("settings.api.title")}</CardTitle>
              </div>
              <CardDescription>
                {t("settings.api.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>{t("settings.api.key")}</Label>
                <div className="flex gap-2">
                  <Input
                    type="password"
                    value="sk-1234567890abcdef1234567890abcdef"
                    readOnly
                  />
                  <Button variant="outline" onClick={handleCopyApiKey}>
                    {t("settings.api.copy")}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {t("settings.api.hint")}
                </p>
              </div>
              <Button variant="outline">{t("settings.api.regenerate")}</Button>
            </CardContent>
          </Card>

          <Card className="border-border/40">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="size-5 text-purple-400" />
                <CardTitle>{t("settings.notifications.title")}</CardTitle>
              </div>
              <CardDescription>
                {t("settings.notifications.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>{t("settings.notifications.email")}</Label>
                  <p className="text-xs text-muted-foreground">
                    {t("settings.notifications.emailDesc")}
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>{t("settings.notifications.completion")}</Label>
                  <p className="text-xs text-muted-foreground">
                    {t("settings.notifications.completionDesc")}
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>{t("settings.notifications.usage")}</Label>
                  <p className="text-xs text-muted-foreground">
                    {t("settings.notifications.usageDesc")}
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>{t("settings.notifications.updates")}</Label>
                  <p className="text-xs text-muted-foreground">
                    {t("settings.notifications.updatesDesc")}
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/40">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="size-5 text-purple-400" />
                <CardTitle>{t("settings.security.title")}</CardTitle>
              </div>
              <CardDescription>
                {t("settings.security.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>{t("settings.security.changePassword")}</Label>
                <Input type="password" placeholder={t("settings.security.currentPassword")} />
                <Input type="password" placeholder={t("settings.security.newPassword")} />
                <Input type="password" placeholder={t("settings.security.confirmPassword")} />
              </div>
              <Button onClick={handleSave}>{t("settings.security.updatePassword")}</Button>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>{t("settings.security.twoFactor")}</Label>
                  <p className="text-xs text-muted-foreground">
                    {t("settings.security.twoFactorDesc")}
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  {t("settings.security.enable")}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/40 border-destructive/50">
            <CardHeader>
              <CardTitle className="text-destructive">{t("settings.danger.title")}</CardTitle>
              <CardDescription>
                {t("settings.danger.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>{t("settings.danger.delete")}</Label>
                  <p className="text-xs text-muted-foreground">
                    {t("settings.danger.deleteDesc")}
                  </p>
                </div>
                <Button variant="destructive" size="sm">
                  {t("settings.danger.deleteButton")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border/40">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="size-5 text-purple-400" />
                <CardTitle>{t("settings.subscription.title")}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t("settings.subscription.plan")}</span>
                  <Badge className="bg-gradient-to-r from-purple-500 to-blue-500">
                    Pro
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t("settings.subscription.price")}</span>
                  <span className="font-medium">{language === "zh" ? "¥199/月" : "$29/mo"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t("settings.subscription.renewal")}</span>
                  <span className="text-sm">2026-06-14</span>
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{t("settings.subscription.creditsUsage")}</span>
                  <span>8,420 / 20,000</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
                    style={{ width: "42%" }}
                  />
                </div>
              </div>
              <Button className="w-full" variant="outline">
                {t("settings.subscription.manage")}
              </Button>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 text-white">
                {t("settings.subscription.upgrade")}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/40">
            <CardHeader>
              <CardTitle>{t("settings.usage.title")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.usage.total")}</span>
                <span className="font-medium">12,847</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.usage.month")}</span>
                <span className="font-medium">2,847</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.usage.active")}</span>
                <span className="font-medium">124 {t("common.days")}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("settings.usage.created")}</span>
                <span className="text-sm">2025-12-15</span>
              </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
            <LogOut className="mr-2 size-4" />
            {t("settings.logout")}
          </Button>
        </div>
      </div>
    </div>
  );
}
