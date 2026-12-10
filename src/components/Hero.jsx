// Danly Dela Cruz - danlydelacruz@gmail.com
// the "cover page" of the site, images come in later
export default function Hero({ name, course }) {
  return (
    <section id="home" className="flex min-h-screen items-center justify-center px-4 text-center">
      <div className="w-full max-w-3xl rounded-3xl bg-cream px-6 py-16">
        <h1 className="font-title text-5xl sm:text-7xl">PORTFOLIO</h1>
        <p className="mt-3 text-lg">{name} | {course}</p>
      </div>
    </section>
  )
}
