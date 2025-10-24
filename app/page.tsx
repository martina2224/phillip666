import { SignInForm } from "@/components/sign-in-form"

export default function Page() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-white md:bg-transparent">
      {/* Background image (desktop/tablet only) */}
      <div
        className="absolute inset-0 hidden md:block bg-cover bg-center"
        style={{
          backgroundImage: "url(/IMG/background.png)",
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md">
        <SignInForm />
      </div>
    </div>
  )
}
