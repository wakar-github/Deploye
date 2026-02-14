import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import FileUpload from "@/components/FileUpload"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="flex items-center justify-between px-8 py-6 border-b">
        <div className="text-2xl font-bold tracking-tighter">Deploye</div>
        <div className="space-x-4">
          <Button variant="ghost" asChild>
            <Link to="/signin">Login</Link>
          </Button>
          <Button asChild>
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>
      </nav>
      
      <main className="flex flex-col items-center justify-center text-center px-4 py-24 md:py-32">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6">
         Host Your Website <br />
          <span className="text-primary">faster than ever.</span>
        </h1>
        <p className="max-w-[600px] text-muted-foreground text-lg">
          The ultimate platform for developers to host projects by simple drag and drop.
        </p>
      </main>

    <main className="container mx-auto px-4 text-center">
        <FileUpload />
    </main>

    </div>
  )
}