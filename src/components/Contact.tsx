// src/components/Contact.tsx
export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-20 max-w-4xl mx-auto text-center"
    >
      <h2 className="text-3xl font-bold mb-6">
        Get in Touch
      </h2>

      <p className="mb-8 opacity-80">
        I’m currently looking for opportunities in data analysis
        and data science. Feel free to reach out!
      </p>

      <div className="flex justify-center gap-6">
        <a
          href="mailto:amanchhajed21@gmail.com"
          className="px-6 py-3 border rounded-md hover:opacity-80"
        >
          Email
        </a>

        <a
          href="https://github.com/AmanJain021"
          target="_blank"
          className="px-6 py-3 border rounded-md hover:opacity-80"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/your-linkedin"
          target="_blank"
          className="px-6 py-3 border rounded-md hover:opacity-80"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
