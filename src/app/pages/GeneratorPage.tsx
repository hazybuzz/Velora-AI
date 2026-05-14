import { useState } from "react";
import { Sparkles, Copy, Download, RefreshCw, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import { useLanguage } from "../contexts/LanguageContext";

const mockGeneratedContent = {
  en: `# How to Leverage AI to Boost Marketing Efficiency

In today's fast-paced digital marketing landscape, artificial intelligence is transforming the way we create content. Here are several key advantages:

## 1. Increased Productivity
AI tools can generate high-quality marketing copy in seconds, allowing marketing teams to focus on strategic planning and creative direction.

## 2. Personalized Content
By analyzing user data, AI can tailor personalized messages for different audience segments, improving conversion rates and user engagement.

## 3. Data-Driven Insights
AI can analyze vast amounts of data, identify trends and patterns, helping marketers make smarter decisions.

## 4. Continuous Optimization
Machine learning algorithms continuously learn and improve, ensuring your marketing content remains relevant and effective.

Start using Velora AI and experience the power of next-generation content creation.`,
  zh: `# 如何利用 AI 提升营销效率

在当今快节奏的数字营销环境中，人工智能正在改变内容创作的方式。以下是几个关键优势：

## 1. 提高生产力
AI 工具可以在几秒钟内生成高质量的营销文案，让营销团队能够专注于战略规划和创意方向。

## 2. 个性化内容
通过分析用户数据，AI 可以为不同受众群体定制个性化消息，提高转化率和用户参与度。

## 3. 数据驱动的洞察
AI 能够分析大量数据，识别趋势和模式，帮助营销人员做出更明智的决策。

## 4. 持续优化
机器学习算法可以不断学习和改进，确保你的营销内容始终保持相关性和有效性。

开始使用 Velora AI，体验下一代内容创作的强大功能。`,
};

export function GeneratorPage() {
  const { language, t } = useLanguage();
  const [prompt, setPrompt] = useState("");
  const [contentType, setContentType] = useState("blog");
  const [tone, setTone] = useState("professional");
  const [generating, setGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");

  const contentTypes = [
    { value: "blog", label: t("generator.contentType.blog") },
    { value: "ad", label: t("generator.contentType.ad") },
    { value: "email", label: t("generator.contentType.email") },
    { value: "social", label: t("generator.contentType.social") },
  ];

  const tones = [
    { value: "professional", label: t("generator.tone.professional") },
    { value: "casual", label: t("generator.tone.casual") },
    { value: "assertive", label: t("generator.tone.assertive") },
    { value: "friendly", label: t("generator.tone.friendly") },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error(t("generator.toast.error"));
      return;
    }

    setGenerating(true);
    setGeneratedContent("");

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setGeneratedContent(mockGeneratedContent[language]);
    setGenerating(false);
    toast.success(t("generator.toast.success"));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    toast.success(t("generator.toast.copied"));
  };

  const handleDownload = () => {
    const blob = new Blob([generatedContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "generated-content.md";
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t("generator.toast.downloaded"));
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="mb-2 text-xl sm:text-2xl">{t("generator.title")}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          {t("generator.description")}
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="size-5 text-purple-400" />
              {t("generator.input.title")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>{t("generator.prompt.label")}</Label>
              <Textarea
                placeholder={t("generator.prompt.placeholder")}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[200px] resize-none"
              />
              <p className="text-xs text-muted-foreground">
                {t("generator.prompt.hint")}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>{t("generator.contentType.label")}</Label>
                <Select value={contentType} onValueChange={setContentType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {contentTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t("generator.tone.label")}</Label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tones.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{t("generator.badge.seo")}</Badge>
              <Badge variant="secondary">{t("generator.badge.language")}</Badge>
              <Badge variant="secondary">{t("generator.badge.words")}</Badge>
            </div>

            <Button
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90"
              size="lg"
              onClick={handleGenerate}
              disabled={generating || !prompt.trim()}
            >
              {generating ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {t("generator.button.generating")}
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 size-4" />
                  {t("generator.button.generate")}
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-border/40">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{t("generator.result.title")}</CardTitle>
              {generatedContent && (
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopy}
                  >
                    <Copy className="mr-1.5 size-3.5" />
                    <span className="hidden sm:inline">{t("generator.result.copy")}</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleDownload}
                  >
                    <Download className="mr-1.5 size-3.5" />
                    <span className="hidden sm:inline">{t("generator.result.download")}</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleGenerate}
                  >
                    <RefreshCw className="mr-1.5 size-3.5" />
                    <span className="hidden sm:inline">{t("generator.result.regenerate")}</span>
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {generating ? (
              <div className="flex min-h-[400px] items-center justify-center">
                <div className="space-y-4 text-center">
                  <div className="flex justify-center">
                    <div className="size-12 animate-spin rounded-full border-4 border-purple-500/20 border-t-purple-500" />
                  </div>
                  <div>
                    <p className="font-medium">{t("generator.result.loading")}</p>
                    <p className="text-sm text-muted-foreground">
                      {t("generator.result.loadingDesc")}
                    </p>
                  </div>
                </div>
              </div>
            ) : generatedContent ? (
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap rounded-lg bg-muted/30 p-4 text-sm leading-relaxed">
                  {generatedContent}
                </div>
              </div>
            ) : (
              <div className="flex min-h-[400px] items-center justify-center text-center">
                <div className="space-y-3">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-purple-500/10">
                    <Sparkles className="size-8 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium">{t("generator.result.empty")}</p>
                    <p className="text-sm text-muted-foreground">
                      {t("generator.result.emptyDesc")}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
