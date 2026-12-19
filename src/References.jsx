const FORMS = [
  { title: 'Works Cited', pdf: 'works-cited.pdf', pages: ['works-cited-1.png', 'works-cited-2.png', 'works-cited-3.png'] },
  { title: 'Student Copyright Checklist', pdf: 'copyright-checklist.pdf', pages: ['copyright-checklist.png'] },
  { title: 'Resources and AI Reflection', pdf: 'ai-reflection.pdf', pages: ['ai-reflection-1.png', 'ai-reflection-2.png'] },
];

export default function References() {
  return (
    <main className="references">
      <h1>References</h1>
      {FORMS.map((form) => (
        <div key={form.title}>
          <h2>{form.title}</h2>
          {form.pages.map((page) => (
            <img className="form" src={page} alt={form.title} key={page} />
          ))}
          <p>
            <a href={form.pdf} target="_blank">
              {form.title} (PDF)
            </a>
          </p>
        </div>
      ))}
    </main>
  );
}
