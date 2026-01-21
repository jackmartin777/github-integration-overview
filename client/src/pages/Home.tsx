import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Terminal, GitBranch, GitCommit, Github, Command, Database, ArrowRight, Code } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      {/* Navigation Sidebar (Desktop) / Topbar (Mobile) */}
      <div className="flex flex-col md:flex-row min-h-screen">
        <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-border bg-sidebar p-6 flex flex-col gap-8 sticky top-0 z-10">
          <div className="flex items-center gap-2 font-mono font-bold text-xl tracking-tighter">
            <Terminal className="h-6 w-6 text-primary" />
            <span>MANUS_GH_CLI</span>
          </div>

          <nav className="flex flex-col gap-2 flex-1">
            <Button 
              variant={activeTab === "overview" ? "default" : "ghost"} 
              className="justify-start font-mono"
              onClick={() => setActiveTab("overview")}
            >
              <Command className="mr-2 h-4 w-4" />
              ./overview
            </Button>
            <Button 
              variant={activeTab === "repo" ? "default" : "ghost"} 
              className="justify-start font-mono"
              onClick={() => setActiveTab("repo")}
            >
              <Github className="mr-2 h-4 w-4" />
              ./repository
            </Button>
            <Button 
              variant={activeTab === "data" ? "default" : "ghost"} 
              className="justify-start font-mono"
              onClick={() => setActiveTab("data")}
            >
              <Database className="mr-2 h-4 w-4" />
              ./fetched_data
            </Button>
            <Button 
              variant={activeTab === "capabilities" ? "default" : "ghost"} 
              className="justify-start font-mono"
              onClick={() => setActiveTab("capabilities")}
            >
              <Code className="mr-2 h-4 w-4" />
              ./capabilities
            </Button>
          </nav>

          <div className="text-xs font-mono text-muted-foreground mt-auto">
            <p>STATUS: CONNECTED</p>
            <p>V: 2.4.0</p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto">
          <div className="max-w-5xl mx-auto space-y-12">
            
            {/* Hero Section */}
            <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="relative overflow-hidden border border-border bg-card p-8 md:p-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Terminal className="h-64 w-64" />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center border border-primary px-2 py-1 text-xs font-mono font-bold text-primary bg-primary/10">
                    <span className="animate-pulse mr-2">●</span> SYSTEM READY
                  </div>
                  <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
                    GitHub Integration <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-chart-1 to-chart-2">Overview</span>
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground max-w-2xl font-mono">
                    Seamlessly interact with GitHub repositories directly from the Manus sandbox environment using the GitHub CLI.
                  </p>
                </div>
              </div>
            </section>

            {/* Content Sections */}
            <div className="grid gap-8">
              
              {/* Overview Section */}
              <section id="overview" className={`space-y-6 ${activeTab === "overview" ? "block" : "hidden"}`}>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-2 border-border shadow-[4px_4px_0px_0px_var(--color-border)]">
                    <CardHeader>
                      <CardTitle className="font-mono flex items-center gap-2">
                        <Terminal className="h-5 w-5 text-chart-1" />
                        INITIALIZATION
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">
                        The integration clones your selected repository into the sandbox environment, establishing a secure connection for data retrieval and management.
                      </p>
                      <div className="bg-muted p-4 font-mono text-sm border border-border overflow-x-auto">
                        <span className="text-chart-2">$</span> gh repo clone jackmartin777/Hidenda-call-centre-2026
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-border shadow-[4px_4px_0px_0px_var(--color-border)]">
                    <CardHeader>
                      <CardTitle className="font-mono flex items-center gap-2">
                        <Database className="h-5 w-5 text-chart-2" />
                        EXPLORATION
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">
                        Once cloned, the repository structure is fully accessible. We can navigate directories, read files, and analyze the codebase structure.
                      </p>
                      <div className="bg-muted p-4 font-mono text-sm border border-border overflow-x-auto">
                        <span className="text-chart-2">$</span> ls -la<br/>
                        <span className="text-muted-foreground">drwxrwxr-x  3 ubuntu ubuntu 4096 Jan 21 00:08 .</span><br/>
                        <span className="text-muted-foreground">-rw-rw-r--  1 ubuntu ubuntu   68 Jan 21 00:08 README.md</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Repository Data Section */}
              <section id="repo" className={`space-y-6 ${activeTab === "repo" ? "block" : "hidden"}`}>
                <h2 className="text-2xl font-bold font-mono border-b border-border pb-2">REPOSITORY_DATA</h2>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="md:col-span-2 border-border shadow-sm">
                    <CardHeader>
                      <CardTitle className="font-mono text-sm uppercase text-muted-foreground">Target Repository</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 border border-primary">
                          <Github className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">jackmartin777/Hidenda-call-centre-2026</h3>
                          <p className="text-muted-foreground mt-1">Call centre for AI Agent for Hidenda Tax</p>
                          <div className="flex gap-2 mt-4">
                            <span className="px-2 py-1 bg-muted text-xs font-mono border border-border">Private</span>
                            <span className="px-2 py-1 bg-muted text-xs font-mono border border-border">Updated: 2026-01-13</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-border shadow-sm bg-chart-1/10 border-chart-1">
                    <CardHeader>
                      <CardTitle className="font-mono text-sm uppercase text-chart-1">Status</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center h-32">
                      <div className="text-4xl font-black text-chart-1">ACTIVE</div>
                      <p className="text-xs font-mono text-chart-1/80 mt-2">CONNECTION ESTABLISHED</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle className="font-mono flex items-center gap-2">
                        <GitBranch className="h-5 w-5" />
                        BRANCHES
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 font-mono text-sm">
                        <li className="flex items-center justify-between p-2 bg-muted border border-border">
                          <span>main</span>
                          <span className="text-xs bg-primary text-primary-foreground px-1">DEFAULT</span>
                        </li>
                        <li className="flex items-center justify-between p-2 bg-muted border border-border">
                          <span className="truncate max-w-[200px]">claude/hidenda-ai-voice-agent-r3MT0</span>
                        </li>
                        <li className="flex items-center justify-between p-2 bg-muted border border-border">
                          <span className="truncate max-w-[200px]">devin/1768465811-fix-critical-build-bugs</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle className="font-mono flex items-center gap-2">
                        <GitCommit className="h-5 w-5" />
                        LATEST_COMMIT
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="p-4 bg-muted border border-border font-mono text-sm space-y-2">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>SHA: 16bd835</span>
                          <span>2026-01-13</span>
                        </div>
                        <p className="font-bold">Initial commit</p>
                        <div className="flex items-center gap-2 text-xs mt-2">
                          <div className="h-4 w-4 rounded-full bg-chart-2"></div>
                          <span>Methushael</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Fetched Data Section */}
              <section id="data" className={`space-y-6 ${activeTab === "data" ? "block" : "hidden"}`}>
                <h2 className="text-2xl font-bold font-mono border-b border-border pb-2">FETCHED_DATA_LOG</h2>
                
                <Card className="border-border bg-black text-green-500 font-mono text-sm p-6 overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-blue-500"></div>
                  <ScrollArea className="h-[400px] w-full pr-4">
                    <div className="space-y-4">
                      <div>
                        <span className="text-blue-400">$ gh repo view jackmartin777/Hidenda-call-centre-2026</span>
                        <pre className="mt-2 text-gray-300 whitespace-pre-wrap">
{`jackmartin777/Hidenda-call-centre-2026
Call centre for AI Agent for Hidenda Tax
   Hidenda-call-centre-2026

  Call centre for AI Agent for Hidenda Tax
View this repository on GitHub: https://github.com/jackmartin777/Hidenda-call-centre-2026`}
                        </pre>
                      </div>
                      
                      <Separator className="bg-gray-800" />
                      
                      <div>
                        <span className="text-blue-400">$ gh api repos/.../commits</span>
                        <pre className="mt-2 text-gray-300 whitespace-pre-wrap">
{`{
  "author": "Methushael",
  "date": "2026-01-13T12:09:45Z",
  "message": "Initial commit",
  "sha": "16bd835"
}`}
                        </pre>
                      </div>

                      <Separator className="bg-gray-800" />

                      <div>
                        <span className="text-blue-400">$ gh api repos/.../stats</span>
                        <pre className="mt-2 text-gray-300 whitespace-pre-wrap">
{`{
  "created_at": "2026-01-13T12:04:55Z",
  "default_branch": "main",
  "forks": 0,
  "full_name": "jackmartin777/Hidenda-call-centre-2026",
  "open_issues": 0,
  "private": true,
  "stars": 0,
  "watchers": 0
}`}
                        </pre>
                      </div>
                    </div>
                  </ScrollArea>
                </Card>
              </section>

              {/* Capabilities Section */}
              <section id="capabilities" className={`space-y-6 ${activeTab === "capabilities" ? "block" : "hidden"}`}>
                <h2 className="text-2xl font-bold font-mono border-b border-border pb-2">SYSTEM_CAPABILITIES</h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { cmd: "auth", desc: "Authenticate gh and git with GitHub" },
                    { cmd: "browse", desc: "Open repositories, issues, pull requests in browser" },
                    { cmd: "codespace", desc: "Connect to and manage codespaces" },
                    { cmd: "gist", desc: "Manage gists" },
                    { cmd: "issue", desc: "Manage issues" },
                    { cmd: "org", desc: "Manage organizations" },
                    { cmd: "pr", desc: "Manage pull requests" },
                    { cmd: "project", desc: "Work with GitHub Projects" },
                    { cmd: "release", desc: "Manage releases" },
                    { cmd: "repo", desc: "Manage repositories" },
                  ].map((item) => (
                    <Card key={item.cmd} className="border-border hover:border-primary transition-colors cursor-default group">
                      <CardHeader className="pb-2">
                        <CardTitle className="font-mono text-lg text-primary group-hover:underline">
                          {item.cmd}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-8 p-6 border border-dashed border-border bg-muted/50">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-background border border-border rounded-full">
                      <ArrowRight className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold font-mono">READY FOR DEPLOYMENT</h3>
                      <p className="text-sm text-muted-foreground">
                        The integration is fully tested and operational. You can now proceed with advanced automation tasks.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
