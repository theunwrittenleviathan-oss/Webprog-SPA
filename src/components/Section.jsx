// Danly Dela Cruz, danlydelacruz@gmail.com
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <h2 className="mb-8 text-3xl font-extrabold">{title}</h2>
      {children}
    </section>
  )
}
